-- Messages inbox (/admin/messages): archive done messages, and reply by email.
-- * contact_messages.archived_at: archived messages leave the inbox and show
--   under "Archived" (can be restored).
-- * contact_messages.last_replied_at: when staff last emailed a reply.
-- * contact_message_replies: every reply sent from the site (who, what, when,
--   and whether the email went out). Service role only, via /api/admin/messages.

ALTER TABLE public.contact_messages
  ADD COLUMN IF NOT EXISTS archived_at     timestamptz,
  ADD COLUMN IF NOT EXISTS archived_by     uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS last_replied_at timestamptz;

CREATE INDEX IF NOT EXISTS contact_messages_inbox_idx
  ON public.contact_messages (status, created_at DESC) WHERE archived_at IS NULL;
CREATE INDEX IF NOT EXISTS contact_messages_archived_idx
  ON public.contact_messages (archived_at DESC) WHERE archived_at IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.contact_message_replies (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id    uuid NOT NULL REFERENCES public.contact_messages(id) ON DELETE CASCADE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  sent_by       uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  sent_by_name  text,
  to_email      text NOT NULL,
  subject       text NOT NULL,
  body          text NOT NULL CHECK (length(btrim(body)) BETWEEN 1 AND 10000),
  status        text NOT NULL DEFAULT 'sent' CHECK (status IN ('sent', 'failed')),
  error         text
);

CREATE INDEX IF NOT EXISTS contact_message_replies_msg_idx
  ON public.contact_message_replies (message_id, created_at);

ALTER TABLE public.contact_message_replies ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.contact_message_replies FROM anon, authenticated;
GRANT ALL ON public.contact_message_replies TO service_role;
