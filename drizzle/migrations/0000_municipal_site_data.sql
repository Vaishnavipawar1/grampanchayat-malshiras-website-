CREATE TYPE public.app_role AS ENUM ('super_admin', 'content_editor', 'department_officer', 'viewer');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;
CREATE POLICY "Users can read their own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Super admins can read all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin'));

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  display_name TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.profiles TO authenticated;
GRANT UPDATE (display_name, avatar_url) ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "Super admins can read profiles" ON public.profiles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin'));

CREATE OR REPLACE FUNCTION public.create_profile_for_new_user()
RETURNS TRIGGER
LANGUAGE PLPGSQL
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data ->> 'display_name', ''))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_profile AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_profile_for_new_user();

CREATE TABLE public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_mr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_mr TEXT NOT NULL DEFAULT '',
  summary_en TEXT NOT NULL DEFAULT '',
  content_mr TEXT NOT NULL DEFAULT '',
  content_en TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'news',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  featured BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.news TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.news TO authenticated;
GRANT ALL ON public.news TO service_role;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published news" ON public.news FOR SELECT TO anon, authenticated USING (status = 'published' AND published_at IS NOT NULL AND published_at <= now());
CREATE POLICY "Staff can read all news" ON public.news FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor') OR public.has_role(auth.uid(), 'viewer'));
CREATE POLICY "Editors can create news" ON public.news FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can update news" ON public.news FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor')) WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can delete news" ON public.news FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));

CREATE TABLE public.notices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_mr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_mr TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'notice',
  notice_date DATE NOT NULL DEFAULT CURRENT_DATE,
  expires_at DATE,
  document_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.notices TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.notices TO authenticated;
GRANT ALL ON public.notices TO service_role;
ALTER TABLE public.notices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published notices" ON public.notices FOR SELECT TO anon, authenticated USING (status = 'published' AND published_at IS NOT NULL AND published_at <= now());
CREATE POLICY "Staff can read all notices" ON public.notices FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor') OR public.has_role(auth.uid(), 'viewer'));
CREATE POLICY "Editors can create notices" ON public.notices FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can update notices" ON public.notices FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor')) WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can delete notices" ON public.notices FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));

CREATE TABLE public.development_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_mr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_mr TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'infrastructure',
  project_status TEXT NOT NULL DEFAULT 'proposed' CHECK (project_status IN ('proposed', 'ongoing', 'completed')),
  publication_status TEXT NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'published', 'archived')),
  source_note TEXT NOT NULL DEFAULT '',
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.development_projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.development_projects TO authenticated;
GRANT ALL ON public.development_projects TO service_role;
ALTER TABLE public.development_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published projects" ON public.development_projects FOR SELECT TO anon, authenticated USING (publication_status = 'published');
CREATE POLICY "Staff can read all projects" ON public.development_projects FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor') OR public.has_role(auth.uid(), 'viewer'));
CREATE POLICY "Editors can create projects" ON public.development_projects FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can update projects" ON public.development_projects FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor')) WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can delete projects" ON public.development_projects FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));

CREATE TABLE public.statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label_mr TEXT NOT NULL,
  label_en TEXT NOT NULL,
  value NUMERIC,
  unit_mr TEXT NOT NULL DEFAULT '',
  unit_en TEXT NOT NULL DEFAULT '',
  reference_year INTEGER,
  source TEXT NOT NULL DEFAULT '',
  verified BOOLEAN NOT NULL DEFAULT false,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.statistics TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.statistics TO authenticated;
GRANT ALL ON public.statistics TO service_role;
ALTER TABLE public.statistics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read verified statistics" ON public.statistics FOR SELECT TO anon, authenticated USING (verified = true AND value IS NOT NULL);
CREATE POLICY "Staff can read all statistics" ON public.statistics FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor') OR public.has_role(auth.uid(), 'viewer'));
CREATE POLICY "Editors can create statistics" ON public.statistics FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can update statistics" ON public.statistics FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor')) WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));
CREATE POLICY "Editors can delete statistics" ON public.statistics FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));

CREATE TABLE public.feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL DEFAULT '',
  mobile TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  category TEXT NOT NULL,
  message TEXT NOT NULL,
  consent BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'responded', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.feedback TO anon;
GRANT SELECT, INSERT, UPDATE ON public.feedback TO authenticated;
GRANT ALL ON public.feedback TO service_role;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit feedback" ON public.feedback FOR INSERT TO anon, authenticated WITH CHECK (consent = true AND length(first_name) BETWEEN 1 AND 80 AND length(mobile) BETWEEN 10 AND 16 AND length(subject) BETWEEN 1 AND 160 AND length(message) BETWEEN 10 AND 5000);
CREATE POLICY "Staff can read feedback" ON public.feedback FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor') OR public.has_role(auth.uid(), 'viewer'));
CREATE POLICY "Staff can update feedback status" ON public.feedback FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor')) WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'content_editor'));

CREATE TABLE public.complaints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE,
  citizen_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  ward TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('water_supply', 'street_lighting', 'road_damage', 'waste_collection', 'drainage', 'public_sanitation', 'other')),
  description TEXT NOT NULL,
  consent BOOLEAN NOT NULL CHECK (consent = true),
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_review', 'assigned', 'in_progress', 'resolved', 'closed')),
  department TEXT NOT NULL DEFAULT '',
  internal_notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.complaints TO authenticated;
GRANT ALL ON public.complaints TO service_role;
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authorized staff can read complaints" ON public.complaints FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'department_officer') OR public.has_role(auth.uid(), 'viewer'));
CREATE POLICY "Authorized staff can update complaints" ON public.complaints FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'department_officer')) WITH CHECK (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'department_officer'));

CREATE OR REPLACE FUNCTION public.submit_civic_complaint(
  _citizen_name TEXT,
  _mobile TEXT,
  _email TEXT,
  _ward TEXT,
  _location TEXT,
  _category TEXT,
  _description TEXT,
  _consent BOOLEAN
)
RETURNS TEXT
LANGUAGE PLPGSQL
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_reference TEXT := 'MNP-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16));
BEGIN
  IF _consent IS DISTINCT FROM true
     OR length(trim(_citizen_name)) NOT BETWEEN 1 AND 120
     OR length(regexp_replace(COALESCE(_mobile, ''), '[^0-9]', '', 'g')) NOT BETWEEN 10 AND 16
     OR length(trim(_location)) NOT BETWEEN 1 AND 240
     OR _category NOT IN ('water_supply', 'street_lighting', 'road_damage', 'waste_collection', 'drainage', 'public_sanitation', 'other')
     OR length(trim(_description)) NOT BETWEEN 10 AND 5000 THEN
    RAISE EXCEPTION 'Invalid complaint details';
  END IF;

  INSERT INTO public.complaints (reference, citizen_name, mobile, email, ward, location, category, description, consent)
  VALUES (new_reference, trim(_citizen_name), trim(_mobile), trim(COALESCE(_email, '')), trim(COALESCE(_ward, '')), trim(_location), _category, trim(_description), true);

  RETURN new_reference;
END;
$$;
GRANT EXECUTE ON FUNCTION public.submit_civic_complaint(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, BOOLEAN) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.track_civic_complaint(_reference TEXT, _mobile TEXT)
RETURNS TABLE(reference TEXT, status TEXT, submitted_at TIMESTAMPTZ)
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT c.reference, c.status, c.created_at
  FROM public.complaints AS c
  WHERE c.reference = upper(trim(_reference))
    AND regexp_replace(c.mobile, '[^0-9]', '', 'g') = regexp_replace(COALESCE(_mobile, ''), '[^0-9]', '', 'g')
  LIMIT 1;
$$;
GRANT EXECUTE ON FUNCTION public.track_civic_complaint(TEXT, TEXT) TO anon, authenticated;
