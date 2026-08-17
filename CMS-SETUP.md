# CleanFlip CMS - Setup & Usage Guide

## What is This?

Your CleanFlip website now includes a **Content Management System (CMS)**. This allows you to login to a secure admin panel and edit text content on your website without needing any technical knowledge.

## Quick Start

### 1. Install Dependencies

First, install the required software:

```bash
npm install
```

This downloads all the tools needed to run the CMS.

### 2. Start the Server

To start the CMS server and website:

```bash
npm run dev
```

You should see:
```
🚀 CMS Server running at http://localhost:3000
📊 Admin panel: http://localhost:3000/admin.html
✅ Admin user created: admin@cleanflip.be / ChangeMeOnFirstLogin123!
```

### 3. Login to Admin Panel

Open your browser and go to:
**http://localhost:3000/admin.html**

**Default login credentials:**
- Email: `admin@cleanflip.be`
- Password: `ChangeMeOnFirstLogin123!`

⚠️ **IMPORTANT: Change this password immediately after first login!**

## How to Use the Admin Panel

### Navigate the Dashboard

- **Startpagina (Homepage)** - Edit main page content
- **Contactgegevens (Contact)** - Edit your phone, email, address

### Edit Content

1. Click on a section (Hero, Services, Workflow, etc.)
2. Edit the text fields
3. Click **💾 Alles opslaan** (Save All)
4. Changes appear on your website instantly

### Content Sections

#### Startpagina (Homepage)

**Hero Section**
- Small title at the top
- Large headline
- Description
- _Note: HTML is allowed - use `<br>` for line breaks, `<em>` for italics_

**Diensten (Services)**
- 7 service boxes
- Each has a title and description

**Werkwijze (Workflow)**
- 3-step process
- Customize each step's title and description

**Voordelen (Reasons)**
- 4 key benefits
- Edit titles and descriptions

**Vragen (FAQ)**
- 4 frequently asked questions
- Edit both questions and answers

#### Contactgegevens (Contact Info)

Edit your:
- Phone number
- Email address
- Physical address
- VAT number

## Advanced Setup

### Deploy to Production

For deploying to a live server:

1. **Set environment variables:**
   ```bash
   cp .env.example .env
   ```

2. **Generate a secure JWT secret:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Update `.env`:**
   ```
   JWT_SECRET=your-generated-secret-here
   NODE_ENV=production
   ```

4. **Use a process manager** (like PM2 or systemd) to keep the server running

### Database

- Content is stored in `cms.db` (SQLite database)
- Backup this file regularly to preserve your content
- All changes are logged in an audit table

### Accessing from Different Devices

Once running on your server:
- Local access: `http://localhost:3000/admin.html`
- Remote access: `http://your-server-ip:3000/admin.html`

⚠️ **Security tip:** Use HTTPS in production and a firewall to protect your admin panel.

## Troubleshooting

### "Cannot find module" error
- Run `npm install` to install all dependencies

### Port 3000 already in use
- Change the PORT in `.env` to a different number (e.g., 3001)
- Or stop the other process using that port

### Database errors
- Delete `cms.db` and restart to reset (this clears all content)
- Content will be re-seeded with defaults

### Changes not saving
- Check that you're logged in (token might have expired)
- Try logging out and logging back in
- Check browser console for error messages

## Security Notes

1. **Change the default password immediately**
2. **Use a strong password** (at least 12 characters, mix of letters/numbers/symbols)
3. **Keep dependencies updated:** `npm update`
4. **Use HTTPS** when accessing from the internet
5. **Backup your database regularly** (the `cms.db` file)

## Support

If you need help:
1. Check this guide for your issue
2. Check browser console (F12) for error messages
3. Review the server logs for errors

---

**Version:** 1.0.0  
**Last Updated:** 2026-08-17
