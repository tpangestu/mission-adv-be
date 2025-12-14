# Chill API - REST API with Node.js, Express.js & MySQL

REST API lengkap untuk aplikasi streaming video Chill dengan fitur CRUD movies dan users, authentication, email verification, dan image upload menggunakan arsitektur Service Layer.

## 🚀 Features

- **Authentication System**: JWT-based authentication dengan login/register
- **Email Verification**: Verifikasi email menggunakan nodemailer dan UUID tokens
- **Image Upload**: Upload gambar untuk user avatar dan movie images (portrait & landscape)
- **Query Parameters**: Filter, sort, dan search untuk movies
- **Password Security**: Password hashing menggunakan bcrypt
- **Service Layer Architecture**: Arsitektur yang terorganisir dengan baik
- **CORS Support**: Cross-origin resource sharing enabled
- **File Management**: Static file serving untuk uploaded images

## 🛠 Tech Stack

- **Backend**: Node.js, Express.js v5.2.1
- **Database**: MySQL, MySQL2 v3.15.3
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: Bcrypt v6.0.0
- **Email Service**: Nodemailer
- **File Upload**: Multer
- **Environment**: Dotenv
- **Development**: Nodemon
- **Additional**: CORS, UUID

## 📁 Project Structure

```
Mission Adv BE 1B/
├── src/
│   ├── config/
│   │   └── database.js              # Database connection config
│   ├── controllers/
│   │   ├── moviesController.js      # Movies HTTP request handlers
│   │   └── usersController.js       # Users HTTP request handlers
│   ├── middleware/
│   │   └── authMiddleware.js        # JWT authentication middleware
│   ├── services/
│   │   ├── moviesService.js         # Movies business logic & DML ops
│   │   └── usersService.js          # Users business logic & DML ops
│   ├── routes/
│   │   ├── moviesRoutes.js          # Movies API endpoints
│   │   └── usersRoutes.js           # Users API endpoints
│   └── index.js                     # Main server file
├── uploads/                         # Uploaded images directory
├── .env                            # Environment variables
├── .gitignore
├── chill_db.sql                    # Database schema & sample data
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
1. Install dan start MySQL (bisa menggunakan XAMPP atau WAMP)
2. Buat database bernama `chill_db`
3. Import file `chill_db.sql` atau jalankan query di dalamnya

### 3. Configure Environment
Buat file `.env` dengan konfigurasi berikut:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=chill_db
DB_PORT=3306

# Email Configuration (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# JWT Secret
JWT_SECRET=your-secret-key-or-make-it-long-random-string
```

**Catatan Email Gmail:**
- Aktifkan 2-factor authentication di Gmail
- Generate App Password: Google Account → Security → App Passwords
- Gunakan App Password tersebut di `EMAIL_PASS`

### 4. Run Server
Development mode (auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server akan berjalan di: **http://localhost:3000**

## 📚 API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/users/register
Content-Type: multipart/form-data

username: string (required)
email: string (required, unique)
password: string (required, min 6 chars)
avatar: file (optional, image only - jpg, jpeg, png, gif, max 5MB)
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "johndoe",
      "email": "john@example.com",
      "avatar": "/uploads/avatar-1234567890.jpg",
      "is_verified": true
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Verify Email
```http
GET /api/users/verify-email?token=TOKEN_HERE
```

#### Upload Avatar (Authenticated)
```http
POST /api/users/upload-avatar
Authorization: Bearer JWT_TOKEN
Content-Type: multipart/form-data

avatar: file (required, image only, max 5MB)
```

### Movies Endpoints

#### Get All Movies (with Query Parameters)
```http
GET /api/movies
```

**Query Parameters:**
- `type`: Filter by type ('film' atau 'series')
- `genre`: Filter by genre
- `rating`: Filter by rating
- `isPremium`: Filter by premium status (true/false)
- `sort`: Sort by field (title, rating, releaseDate, createdAt)
- `order`: Sort order (asc, desc)
- `search`: Search in title, genre, dan sinopsis
- `limit`: Limit results (default: all)
- `offset`: Pagination offset

**Examples:**
```http
GET /api/movies?type=film&sort=rating&order=desc
GET /api/movies?search=spider&limit=10
GET /api/movies?genre=action&isPremium=false
```

#### Get Movie by ID (Authenticated)
```http
GET /api/movies/:id
Authorization: Bearer JWT_TOKEN
```

#### Create Movie (Authenticated, with Image Upload)
```http
POST /api/movies
Authorization: Bearer JWT_TOKEN
Content-Type: multipart/form-data

title: string (required)
type: string (required, 'film' atau 'series')
genre: string (optional)
rating: string (optional)
isPremium: string (optional, 'true' atau 'false')
image: file (optional, image only - jpg, jpeg, png, gif, max 10MB)
imageLandscape: file (optional, image only, max 10MB)
```

**Field Name Options:**
- Portrait image: `portrait` atau `image`
- Landscape image: `landscape` atau `imageLandscape`

#### Update Movie (Authenticated, supports text & images)
```http
PUT /api/movies/:id
Authorization: Bearer JWT_TOKEN
```

**Option 1 - Update text only:**
```http
Content-Type: application/json

{
  "title": "Updated Title",
  "rating": "9.0"
}
```

**Option 2 - Update text + images:**
```http
Content-Type: multipart/form-data

title: Updated Title
rating: 9.0
image: [file]
imageLandscape: [file]
```

**Option 3 - Update images only:**
```http
Content-Type: multipart/form-data

image: [file]
imageLandscape: [file]
```

#### Delete Movie (Authenticated)
```http
DELETE /api/movies/:id
Authorization: Bearer JWT_TOKEN
```

### Users Endpoints (Admin/Management)

#### Get All Users
```http
GET /api/users
```

#### Get User by ID
```http
GET /api/users/:id
```

#### Update User
```http
PUT /api/users/:id
Content-Type: application/json

{
  "username": "newusername",
  "avatar": "http://example.com/new-avatar.jpg"
}
```

#### Delete User
```http
DELETE /api/users/:id
```

## 🗄 Database Schema

### Table: moviesData

**Field Wajib:**
- `id` - Primary Key, Auto Increment
- `title` (VARCHAR 255) - Judul film/series
- `type` (ENUM) - Tipe konten: 'film' atau 'series'

**Field Opsional:**
- `rating` (VARCHAR 10) - Rating film (ex: "8.5")
- `genre` (VARCHAR 255) - Genre film (ex: "Action, Adventure")
- `duration` (VARCHAR 50) - Durasi film (ex: "2j 15m")
- `releaseDate` (VARCHAR 10) - Tahun rilis (ex: "2023")
- `isPremium` (BOOLEAN) - Status premium (default: FALSE)
- `topTenRank` (BOOLEAN) - Top 10 ranking
- `newEps` (BOOLEAN) - Episode baru
- `image` (TEXT) - URL gambar portrait
- `imageLandscape` (TEXT) - URL gambar landscape
- `sinopsis` (TEXT) - Sinopsis film
- Various boolean flags untuk categories (trending, popular, etc.)

### Table: users

**Field Wajib:**
- `id` - Primary Key, Auto Increment
- `username` (VARCHAR 100) - Nama user
- `email` (VARCHAR 255) - Email (unique)
- `password` (VARCHAR 255) - Password (hashed dengan bcrypt)

**Field Opsional:**
- `avatar` (TEXT) - URL avatar user
- `verification_token` (VARCHAR 255) - Token untuk verifikasi email
- `is_verified` (BOOLEAN) - Status verifikasi email (default: FALSE)
- `createdAt` - Timestamp pembuatan otomatis

## 🧪 Testing dengan Postman

### 1. Register User
```http
POST http://localhost:3000/api/users/register
Content-Type: multipart/form-data

username: johndoe
email: john@example.com
password: password123
avatar: [select image file - optional]
```

### 2. Login User
```http
POST http://localhost:3000/api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```
Copy token dari response untuk digunakan di endpoint yang membutuhkan authentication.

### 3. Create Movie with Images
```http
POST http://localhost:3000/api/movies
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data

title: Blue Lock
type: series
genre: Sports, Animation
rating: 8.5
isPremium: false
image: [select portrait image file]
imageLandscape: [select landscape image file]
```

### 4. Get Movies with Filters
```http
GET http://localhost:3000/api/movies?type=series&sort=rating&order=desc&limit=10
```

### 5. Update Movie (Text + Images)
```http
PUT http://localhost:3000/api/movies/1
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data

title: Blue Lock Season 2
rating: 9.0
image: [select new portrait image]
```

## 🔧 Configuration Details

### JWT Configuration
- Token expires in: Default dari jsonwebtoken library
- Secret key: Diambil dari `JWT_SECRET` di .env
- Token di-verify di setiap request yang membutuhkan authentication

### File Upload Configuration
- **Avatar**: Max 5MB, jpg/jpeg/png/gif only
- **Movie Images**: Max 10MB per file, max 10 files
- **Storage**: Local filesystem di folder `uploads/`
- **Serving**: Static files accessible via `/uploads/` endpoint

### Email Configuration
- Provider: Gmail (dapat diubah ke provider lain)
- Template: HTML email template untuk verifikasi
- Token: UUID v4 untuk verification token

### Password Security
- Hashing: Bcrypt dengan salt rounds 10
- Validation: Minimum 6 karakter saat register
- Storage: Hanya hash yang disimpan, bukan plain text

## 🛡 Security Features

1. **Authentication**: JWT-based authentication untuk sensitive endpoints
2. **Password Hashing**: Bcrypt untuk secure password storage
3. **Email Verification**: Required untuk login verification
4. **File Upload Security**: File type dan size validation
5. **Input Validation**: Required field validation
6. **CORS Protection**: Configurable CORS settings
7. **SQL Injection Prevention**: MySQL2 parameterized queries

## 📝 Error Responses

Standard error response format:
```json
{
  "error": "Error message description"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created successfully
- `400` - Bad request/validation error
- `401` - Unauthorized/Invalid token
- `404` - Not found
- `409` - Conflict (email already exists)
- `500` - Internal server error

## 🔍 Advanced Query Examples

### Complex Filtering
```http
GET /api/movies?type=film&genre=action&isPremium=false&sort=rating&order=desc&limit=5
```

### Search Multiple Fields
```http
GET /api/movies?search=spider&sort=title&order=asc
```

### Pagination
```http
GET /api/movies?limit=20&offset=40
```

### Trending Content
```http
GET /api/movies?trending=true&sort=rating&order=desc
```

## 🚀 Production Deployment Notes

### Environment Variables
Pastikan semua environment variables di-set dengan benar:
- Database credentials
- JWT secret key yang kuat
- Email configuration yang valid
- CORS yang sesuai dengan domain frontend

### File Upload Considerations
- Monitor storage space di folder `uploads/`
- Setup backup strategy untuk uploaded files
- Consider using cloud storage untuk production scale

### Database Optimization
- Setup proper indexes untuk frequent queries
- Monitor database performance
- Setup regular backups

### Security Best Practices
- Use HTTPS di production
- Implement rate limiting
- Setup monitoring dan logging
- Regular security updates

## 🐛 Troubleshooting

### Common Issues

1. **"Token expired"**: Login kembali untuk mendapat token baru
2. **"Email already exists"**: Gunakan email yang berbeda
3. **"Only image files are allowed"**: Pastikan file format sesuai
4. **"Route not found"**: Pastikan URL endpoint benar
5. **Database connection error**: Periksa MySQL service dan credentials

### Debug Mode
Untuk debugging, tambahkan logging di controllers atau gunakan:
```bash
DEBUG=* npm start
```

## 📞 Support

Jika ada pertanyaan atau issues, silakan:
1. Cek troubleshooting section
2. Review API endpoint documentation
3. Verify database configuration
4. Check environment variables setup

---

**API Version**: 1.0.0
**Last Updated**: 2024
**Node.js Version**: 18+ recommended