HEPHENA WEBSITE, VERCEL VERSION

SET UP (once)
1. Sign in at vercel.com, then go to vercel.com/drop and drop in the zip.
2. Open the new project. Go to Storage, choose Create Storage, then Blob.
   - Set access to Public.
   - Turn on "Add a read-write token env var to this connection".
3. Go to Settings, then Environment Variables, and add:
   Name   ADMIN_PASSWORD
   Value  a long password only you know (12 characters or more)
4. Redeploy from the Deployments page, so the site picks up both settings.

ADDING WORK
Go to your-site-address/admin and sign in. You return to the Work section
with an "Add work" button. Open any piece to move it to the front or remove it.
Removing a piece also deletes its file from your storage.

CHANGING THE PASSWORD
Edit ADMIN_PASSWORD on Vercel and redeploy. This signs you out everywhere.

USING YOUR OWN DOMAIN
Add it under Settings, then Domains, and redeploy once so the picture shown
when you share the link uses the new address.

CHANGING THE SITE
Edit the files, zip them again and drop the zip onto the same project in Vercel.
Work you've added stays, because it is kept in storage and not in these files.

public/index.html   the page and its text
public/style.css    colours, fonts, layout
public/app.js       animation, gallery, contact links (phone and email at the top)
public/admin.html   the sign-in page
api/ and lib/       sign-in, uploads and the list of work
