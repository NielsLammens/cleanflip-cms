# CleanFlip CMS - Complete System Documentation

## 📋 Overview

Your CleanFlip website has been converted into a **Content Management System (CMS)**. This means your customer (or you) can login to a secure admin panel and edit website content without touching any code.

## 🎯 What This Solves

**Before:** Content was hardcoded in HTML files — required editing files manually
**After:** Content is in a database — customer can update it from a simple admin dashboard

## 📦 What's Included

### Backend (Server-Side)
- **Express.js** - Web server that handles requests
- **SQLite** - Database where content is stored
- **Authentication** - Secure login with passwords and tokens
- **API** - Endpoints for reading/writing content

### Frontend (Client-Side)
- **Admin Dashboard** - Beautiful interface for editing content
- **Login Screen** - Secure authentication
- **Responsive Design** - Works on desktop, tablet, mobile

### Documentation (4 Guides)
1. **QUICK-START.md** - Fast 3-step setup (read this first!)
2. **CMS-SETUP.md** - Complete installation & deployment guide
3. **FOR-YOUR-CUSTOMER.md** - Guide for non-technical website owner
4. **ARCHITECTURE.md** - Technical details for developers

## 🚀 Quick Start (3 Steps)

### Step 1: Install
```bash
npm install
```

### Step 2: Run
```bash
npm run dev
```

You'll see:
```
🚀 CMS Server running at http://localhost:3000
📊 Admin panel: http://localhost:3000/admin.html
✅ Admin user created: admin@cleanflip.be / ChangeMeOnFirstLogin123!
```

### Step 3: Login
- Open: **http://localhost:3000/admin.html**
- Email: `admin@cleanflip.be`
- Password: `ChangeMeOnFirstLogin123!`
- **⚠️ Change this password immediately!**

## 📁 File Structure

```
CleanFlip-website-SEO/
│
├─ 🚀 server.mjs              Main Express server
├─ 📊 db.mjs                  Database module
├─ 🔐 admin.html              Admin panel (start here!)
│
├─ 📄 index.html              Homepage
├─ 📄 [other pages].html      Service pages
├─ 🎨 styles.css              Website styling
├─ 📜 script.js               Website JavaScript
│
├─ 📦 node_modules/           Installed packages
├─ 📋 package.json            Project dependencies
├─ 📋 package-lock.json       Locked versions
│
├─ 💾 cms.db                  SQLite database (created on first run)
│
├─ 📚 QUICK-START.md          Fast setup guide ← START HERE
├─ 📚 CMS-SETUP.md            Full technical guide
├─ 📚 FOR-YOUR-CUSTOMER.md    End-user guide
├─ 📚 ARCHITECTURE.md         Developer documentation
├─ 📚 CMS-README.md           This file
│
└─ .env.example               Environment template
```

## 🔄 How It Works

```
1. Customer opens admin panel
   ↓
2. Logs in with email/password
   ↓
3. Edits text in form fields
   ↓
4. Clicks "Save All"
   ↓
5. Content is stored in database
   ↓
6. Website immediately shows updated content
```

## ✏️ What Can Be Edited

### Homepage
- **Hero Section**: Main headline and tagline
- **Services**: 7 service boxes with titles/descriptions
- **Workflow**: 3-step process
- **Reasons**: 4 key benefits
- **FAQ**: Common questions and answers

### Contact Info
- Phone number
- Email address
- Physical address
- VAT number

## 🔐 Security Features

✅ **Password Protection** - Passwords are hashed with bcryptjs
✅ **Token Authentication** - JWT tokens expire after 7 days
✅ **Audit Logging** - Every change is logged with timestamp & user
✅ **CORS Protection** - Controls which origins can access the API
✅ **Database Isolation** - Database is not exposed to the web

## 👤 Default Admin Account

**Email:** `admin@cleanflip.be`
**Password:** `ChangeMeOnFirstLogin123!`

⚠️ **CRITICAL:** Change this on first login!

## 📚 Documentation Guide

Choose the right guide based on your need:

| Who? | Read This | Why? |
|------|-----------|------|
| You (developer) | **QUICK-START.md** | Fast setup overview |
| You (deploying) | **CMS-SETUP.md** | How to install & deploy |
| Your customer | **FOR-YOUR-CUSTOMER.md** | How to use the admin panel |
| Other developers | **ARCHITECTURE.md** | How the system works |

## 🛠️ Common Tasks

### Change the Admin Password

After logging in for the first time:
1. The password is stored in the database
2. Currently, password changes need to be done directly via database update
3. For future versions, a password reset feature can be added

### Add More Content Fields

To add a new editable field:

1. Add to database seed in `db.mjs`:
   ```javascript
   ['page', 'section', 'key', 'default_value']
   ```

2. Add input in `admin.html`:
   ```html
   <input type="text" data-page="page" data-section="section" data-key="key">
   ```

3. Done! The API handles everything else.

### Export/Backup Content

The database is stored in `cms.db`. To backup:
```bash
cp cms.db cms.db.backup
```

To restore:
```bash
cp cms.db.backup cms.db
```

### Reset Everything

To start fresh (deletes all content):
```bash
rm cms.db
npm run dev
```

## 🌐 Deploying to Production

### On Your Server

1. **Install Node.js** on your server (version 14+)

2. **Copy files** to server:
   ```bash
   scp -r CleanFlip-website-SEO/ user@server:/var/www/cleanflip/
   ```

3. **Install dependencies**:
   ```bash
   cd /var/www/cleanflip
   npm install
   ```

4. **Create `.env` file**:
   ```bash
   cp .env.example .env
   nano .env  # Edit with your settings
   ```

5. **Generate secure JWT secret**:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

6. **Set up process manager** (PM2):
   ```bash
   npm install -g pm2
   pm2 start server.mjs --name cleanflip-cms
   pm2 startup
   pm2 save
   ```

7. **Use reverse proxy** (nginx) to handle HTTPS:
   ```nginx
   server {
     listen 443 ssl;
     server_name your-domain.com;
     
     location / {
       proxy_pass http://localhost:3000;
     }
   }
   ```

8. **Set firewall** to allow only HTTPS (port 443):
   ```bash
   ufw allow 443/tcp
   ufw deny 3000/tcp
   ```

## 🔧 Environment Variables

Create `.env` file:
```
PORT=3000
JWT_SECRET=your-32-character-random-string
NODE_ENV=production
```

## 📊 Database Structure

### Users Table
```
id        | email              | password (hashed)        | name   | created_at
1         | admin@cleanflip.be | $2a$10$...encrypted...   | Admin  | 2026-08-17
```

### Content Table
```
page   | section  | key              | value                          | updated_at
home   | hero     | eyebrow          | "Ontruiming & schoonmaak..."   | 2026-08-17
home   | services | service_1_title  | "Inboedel ontruimen"           | 2026-08-17
global | contact  | phone            | "0472 30 33 08"                | 2026-08-17
```

### Audit Log Table
```
user_id | action | page | section  | old_value | new_value | created_at
1       | update | home | services | "Old text" | "New text" | 2026-08-17
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | Change PORT in `.env` to 3001 (or 8080) |
| "Cannot find module" | Run `npm install` |
| Database errors | Delete `cms.db` and restart |
| Can't login | Verify email/password, try clearing browser cache |
| Changes not showing | Click "Save All", wait 2 seconds, refresh browser |
| 404 on admin.html | Make sure server is running on correct port |

## 🚪 Accessing the Admin Panel

### Local Development
```
http://localhost:3000/admin.html
```

### Production (on your server)
```
https://your-domain.com/admin.html
```

## 📞 Support

If you encounter issues:

1. **Check the logs** - Look for error messages when running `npm run dev`
2. **Verify Node.js** - Make sure you have Node 14+ installed
3. **Test the API** - Try accessing `http://localhost:3000/api/content` in browser
4. **Check database** - Ensure `cms.db` file exists and is readable
5. **Browser console** - Press F12 to see JavaScript errors

## ✨ Features

✅ Non-technical content editing
✅ Secure admin panel with login
✅ Real-time website updates
✅ Audit trail of all changes
✅ Mobile-friendly interface
✅ No external dependencies (except Node packages)
✅ Easy to deploy
✅ Small database footprint (SQLite)
✅ Easy to backup and restore
✅ Extensible architecture

## 🎁 Bonus: Future Enhancements

These could be added later:
- Rich text editor (for formatted content)
- Image upload and management
- Multi-language support
- Page publishing schedule
- Content versioning
- Two-factor authentication
- Email notifications
- Admin user management

## 📝 License & Attribution

Built with:
- **Express.js** - Web framework
- **SQLite** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📅 Version Info

**Version:** 1.0.0
**Created:** August 17, 2026
**Status:** Production Ready

---

**That's it!** Your website now has a professional CMS. 🎉

**Next Steps:**
1. Read **QUICK-START.md** to get running locally
2. Test editing content in the admin panel
3. Deploy to your server using **CMS-SETUP.md**
4. Give your customer **FOR-YOUR-CUSTOMER.md** as their guide

Questions? Check the documentation or contact your hosting provider.
