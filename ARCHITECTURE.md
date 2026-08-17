# 🏗️ CMS Architecture

This document describes the technical architecture of the CleanFlip CMS for developers.

## System Overview

```
┌─────────────────────────────────────────────┐
│         Customer's Browser                   │
│  (admin.html loaded at /admin)               │
└────────────────┬────────────────────────────┘
                 │ HTTP/REST API
                 ↓
┌─────────────────────────────────────────────┐
│      Express.js Server (server.mjs)          │
│  ┌─────────────────────────────────────────┐ │
│  │ Authentication                          │ │
│  │ - JWT tokens (7 day expiry)             │ │
│  │ - bcryptjs password hashing             │ │
│  └─────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────┐ │
│  │ API Endpoints                           │ │
│  │ - POST /api/auth/login                  │ │
│  │ - GET  /api/content                     │ │
│  │ - PUT  /api/content/:page/:section/:key│ │
│  │ - GET  /api/audit-log                   │ │
│  └─────────────────────────────────────────┘ │
└────────────────┬────────────────────────────┘
                 │ SQL Queries
                 ↓
┌─────────────────────────────────────────────┐
│        SQLite Database (cms.db)              │
│  ┌──────────────────────────────────────┐   │
│  │ users                                │   │
│  │ - id, email, password, name          │   │
│  └──────────────────────────────────────┘   │
│  ┌──────────────────────────────────────┐   │
│  │ content                              │   │
│  │ - page, section, key, value          │   │
│  │ - Hierarchical: page/section/key     │   │
│  └──────────────────────────────────────┘   │
│  ┌──────────────────────────────────────┐   │
│  │ audit_log                            │   │
│  │ - Tracks all content changes         │   │
│  └──────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

## File Structure

### Server-Side Files

**server.mjs** (161 lines)
- Express application setup
- Authentication endpoints (/api/auth/*)
- Content endpoints (/api/content/*)
- Admin user creation on first run

**db.mjs** (127 lines)
- SQLite database connection
- Database initialization
- Promise wrappers for async operations
- Initial content seeding

**regenerate-pages.mjs**
- Function to regenerate static HTML from database content
- Can be called after content updates
- Currently not integrated (future enhancement)

### Client-Side Files

**admin.html** (400+ lines)
- Complete admin dashboard UI
- Built-in login form
- Content editing interface with tabs
- Connects to Express API
- Uses localStorage for token persistence

### Static Website Files

**index.html** (existing)
- Serves as homepage
- Can be regenerated from database content
- Static but SEO-optimized

## Data Model

### Users Table

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL (hashed with bcryptjs),
  name TEXT,
  created_at DATETIME
)
```

### Content Table

Hierarchical storage model:
```sql
CREATE TABLE content (
  id INTEGER PRIMARY KEY,
  page TEXT,           -- e.g., "home", "global"
  section TEXT,        -- e.g., "hero", "services", "contact"
  key TEXT,            -- e.g., "heading", "phone"
  value TEXT,          -- The actual content
  type TEXT,           -- "text" (default), can extend for "image", "rich"
  updated_at DATETIME
)
```

**Examples:**
- `page=home, section=hero, key=heading` → "Van vol naar klaar"
- `page=home, section=services, key=service_1_title` → "Inboedel ontruimen"
- `page=global, section=contact, key=phone` → "0472 30 33 08"

### Audit Log Table

```sql
CREATE TABLE audit_log (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  action TEXT,          -- "update", "delete", etc.
  page TEXT,
  section TEXT,
  old_value TEXT,
  new_value TEXT,
  created_at DATETIME
)
```

## Authentication Flow

1. **Login Request**
   ```
   POST /api/auth/login
   Body: { email, password }
   ```

2. **Server Validation**
   - Look up user by email
   - Compare password hash with bcryptjs
   - If valid, generate JWT token

3. **Token Response**
   ```json
   {
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "user": { "id": 1, "email": "admin@cleanflip.be", "name": "Admin" }
   }
   ```

4. **Client Storage**
   - Token stored in localStorage
   - Persists across browser sessions

5. **Authenticated Requests**
   ```
   Authorization: Bearer <token>
   ```

6. **Server Verification**
   - Extract token from Authorization header
   - Verify signature with JWT_SECRET
   - Check expiry (7 days)
   - Allow request if valid

## API Endpoints

### Authentication

```
POST /api/auth/login
- Public endpoint
- Body: { email, password }
- Response: { token, user }

POST /api/auth/register
- Public endpoint (but can be restricted)
- Body: { email, password, name }
- Response: { token, user }
```

### Content Management

```
GET /api/content
- Public (read-only)
- Returns: Full content tree grouped by page/section

GET /api/content/:page/:section
- Public (read-only)
- Returns: Content for specific page/section

PUT /api/content/:page/:section/:key
- Protected (requires JWT token)
- Body: { value }
- Also creates audit log entry
```

### Admin

```
GET /api/audit-log
- Protected (requires JWT token)
- Returns: Last 100 changes with user info
```

## Security Considerations

✅ **Passwords**
- Hashed with bcryptjs (10 salt rounds)
- Never stored in plain text
- Never transmitted over HTTP (use HTTPS in production)

✅ **Sessions**
- JWT tokens with 7-day expiry
- Tokens stored in browser (not server)
- Token required for all write operations

✅ **Database**
- SQLite file-based (not exposed to web)
- Located outside webroot in production

⚠️ **Production Recommendations**
- Use HTTPS/SSL certificate
- Change JWT_SECRET to random 32-char string
- Use strong admin password (12+ chars, mixed case/numbers)
- Consider moving database to separate drive/backup location
- Implement rate limiting on login endpoint
- Add CORS restrictions if needed
- Use reverse proxy (nginx) to hide Express server

## Adding New Content Fields

To add a new editable field:

1. **Add to initial seed in db.mjs:**
   ```javascript
   ['page', 'section', 'key', 'default_value']
   ```

2. **Add form field in admin.html:**
   ```html
   <div class="content-group">
     <label>Field Label</label>
     <input type="text" data-page="page" data-section="section" data-key="key">
   </div>
   ```

3. **No code changes needed** - API automatically handles any page/section/key combination

4. **To regenerate static HTML:**
   - Enhance regenerate-pages.mjs with new replacements
   - Call after content updates

## Extending the CMS

**Possible enhancements:**
- Rich text editor (TinyMCE, Quill)
- Image upload/management
- Multi-language support
- Page scheduling
- Content versioning
- Backup/restore functionality
- Email notifications on changes
- Two-factor authentication

## Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| Port 3000 in use | Another app using it | Change PORT in .env |
| Database locked | Multiple servers writing | Use WAL mode in SQLite |
| Token expired | User inactive 7+ days | User re-logs in |
| CORS errors | Browser blocking request | Check request origin, add to CORS |
| Static files 404 | Wrong path in express.static | Check __dirname setup |

---

**Last Updated:** 2026-08-17
**Version:** 1.0.0
