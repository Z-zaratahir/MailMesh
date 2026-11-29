# MailMesh

A prototype that helps university officers answer a high volume of student emails. MailMesh groups repeated questions so an officer can answer many students at once, and gives students a plain-text status for each request.

Built for Applied HCI

## Run it

No install, no server, no internet needed.

1. Unzip the folder.
2. Open `index.html` in Chrome.
3. Sign in (the sign-in is simulated):

| Role | User name | Password |
|---|---|---|
| Officer | `admin` | `12345` |
| Student | `student` | `12345` |

All data is invented sample data. Nothing is sent, stored or read from a real mailbox. Reload the page to start again, or use **Reset demo data** on the officer's empty screen.

## What you can do

**Officer**
- Open an email and reply. The reply box starts empty; **Insert suggested reply** adds a template.
- Send one reply to a group of students who asked the same question (with a confirmation list and Undo).
- Close an email with a reason, including your own ("Other"), with a preview of what the student will see.
- Filter by Pending, Answered and Closed, **Reopen** any answered or closed email, search, and sort by longest waiting or newest.
- Confirmation banner stays until dismissed and is announced to screen readers.
- Read the Campus FAQs and open Settings (theme, text options, simulated connected mailbox).

**Student**
- See each request with a plain-text status, open it for details, and read Campus FAQs.
