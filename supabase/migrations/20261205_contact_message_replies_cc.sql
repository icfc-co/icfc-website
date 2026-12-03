-- Replies from the messages inbox can CC other people; keep who was copied.
ALTER TABLE public.contact_message_replies
  ADD COLUMN IF NOT EXISTS cc text[] NOT NULL DEFAULT '{}';
