# 🚀 CleanFlip CMS - Quick Start Guide

Your website is now a **Content Management System** where you or your customer can login and edit content easily!

## In 3 Steps

### Step 1: Start the Server
```bash
npm run dev
```

You'll see:
```
🚀 CMS Server running at http://localhost:3000
📊 Admin panel: http://localhost:3000/admin.html
```

### Step 2: Login to Admin Panel
Go to **http://localhost:3000/admin.html**

**Default credentials:**
- Email: `admin@cleanflip.be`
- Password: `ChangeMeOnFirstLogin123!`

⚠️ **Change this password immediately!**

### Step 3: Edit Content
1. Choose a section (Hero, Services, Workflow, etc.)
2. Edit text fields
3. Click **💾 Alles opslaan** (Save All)
4. Changes appear on your website instantly

## What You Can Edit

**Startpagina (Homepage)**
- Hero section: headline, description
- Services: 7 service cards (titles + descriptions)
- Workflow: 3-step process (customize each step)
- Reasons: 4 key benefits (why choose CleanFlip)
- FAQ: 4 questions and answers

**Contactgegevens (Contact Info)**
- Phone number
- Email address
- Physical address
- VAT number

## Directory Structure

```
CleanFlip-website-SEO/
├── server.mjs              # Express backend
├── db.mjs                  # Database module
├── admin.html              # Admin panel (go here to edit content)
├── index.html              # Homepage (updated from database)
├── [other pages].html      # Other website pages
├── cms.db                  # Database file (created on first run)
├── CMS-SETUP.md            # Full setup documentation
└── package.json            # Dependencies
```

## Key Features

✅ **Secure Login** - Only authorized users can edit content
✅ **No Code Required** - Simple form-based editing
✅ **Instant Updates** - Changes appear on website immediately
✅ **Audit Trail** - Track all content changes
✅ **SQLite Database** - All data stored locally
✅ **Mobile Friendly** - Edit from any device

## Stopping the Server

Press `Ctrl + C` in the terminal where the server is running.

## For Production Deployment

See **CMS-SETUP.md** for:
- Environment variables setup
- Secure password generation
- Deploying to a live server
- Backing up your database
- Troubleshooting

---

**You're all set!** 🎉 Your CleanFlip website now has a professional CMS.
