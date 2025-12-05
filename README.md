# Goodweeks Tourism - Hotel Management Backend API

A backend-only hotel search and markup management module built with **Node.js**, **Express.js**, and **MySQL**.

## 📋 Features

- **Hotel Search API**: Search hotels by city with dynamic pricing based on markup
- **Markup Management**: Full CRUD operations for city-wise markup percentages
- **Pricing Logic**: `finalPrice = base_price + (base_price * markup / 100)`
- **Default Markup**: 5% applied when no city-specific markup exists

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Additional**: cors, dotenv, mysql2

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── hotelController.js # Hotel search logic
│   └── markupController.js# Markup CRUD logic
├── routes/
│   ├── hotelRoutes.js     # Hotel API routes
│   └── markupRoutes.js    # Markup API routes
├── sql/
│   └── schema.sql         # Database schema with sample data
├── env.example            # Environment variables template
├── .gitignore
├── package.json
├── server.js              # Main entry point
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Setup Environment Variables

1. Copy the example environment file:
```bash
cp env.example .env
```

2. Edit `.env` with your MySQL credentials:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hotel_management
DB_PORT=3306
```

### Step 4: Setup Database

1. Open MySQL command line or MySQL Workbench
2. Run the schema file to create database and tables:

```bash
mysql -u root -p < sql/schema.sql
```

Or copy the contents of `sql/schema.sql` and run in MySQL Workbench.

### Step 5: Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will start at: `http://localhost:3000`

---

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

---

### Module 1: Hotel Search API

#### Search Hotels

```http
GET /api/hotels/search
```

**Query Parameters:**

| Parameter  | Type   | Required | Description                    |
|------------|--------|----------|--------------------------------|
| city       | string | Yes      | City name to search hotels     |
| check_in   | string | Yes      | Check-in date (YYYY-MM-DD)     |
| check_out  | string | Yes      | Check-out date (YYYY-MM-DD)    |

**Example Request:**
```
GET /api/hotels/search?city=Mumbai&check_in=2024-01-15&check_out=2024-01-18
```

**Example Response:**
```json
{
  "success": true,
  "message": "Hotels fetched successfully",
  "data": {
    "city": "Mumbai",
    "check_in": "2024-01-15",
    "check_out": "2024-01-18",
    "nights": 3,
    "markup_applied": "10%",
    "total_hotels": 3,
    "hotels": [
      {
        "id": 1,
        "name": "Grand Plaza Hotel",
        "city": "Mumbai",
        "rating": 4.5,
        "base_price": 5000,
        "markup_percentage": 10,
        "markup_amount": 500,
        "final_price": 5500
      }
    ]
  }
}
```

---

### Module 2: Admin Markup CRUD API

#### 1. Create Markup

```http
POST /api/markups
```

**Request Body:**
```json
{
  "city": "Hyderabad",
  "markup": 9.5
}
```

**Response:**
```json
{
  "success": true,
  "message": "Markup created successfully",
  "data": {
    "id": 6,
    "city": "Hyderabad",
    "markup": 9.5
  }
}
```

#### 2. Get All Markups

```http
GET /api/markups
```

**Response:**
```json
{
  "success": true,
  "message": "Markups fetched successfully",
  "data": {
    "total": 5,
    "markups": [
      {
        "id": 1,
        "city": "Bangalore",
        "markup": 7,
        "created_at": "2024-01-01T00:00:00.000Z",
        "updated_at": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

#### 3. Get Markup by ID

```http
GET /api/markups/:id
```

**Example:** `GET /api/markups/1`

**Response:**
```json
{
  "success": true,
  "message": "Markup fetched successfully",
  "data": {
    "id": 1,
    "city": "Mumbai",
    "markup": 10,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

#### 4. Update Markup

```http
PUT /api/markups/:id
```

**Request Body:**
```json
{
  "markup": 12
}
```

**Response:**
```json
{
  "success": true,
  "message": "Markup updated successfully",
  "data": {
    "id": 1,
    "city": "Mumbai",
    "markup": 12,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T12:00:00.000Z"
  }
}
```

#### 5. Delete Markup

```http
DELETE /api/markups/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Markup for Mumbai deleted successfully",
  "data": {
    "deleted_id": 1
  }
}
```

---

## 🔢 Pricing Formula

```
finalPrice = base_price + (base_price * markup / 100)
```

**Example:**
- Base Price: ₹5000
- Markup: 10%
- Markup Amount: 5000 × 10 / 100 = ₹500
- Final Price: 5000 + 500 = ₹5500

**Note:** If no markup exists for a city, a default markup of **5%** is applied.

---

## 📮 Postman Collection

Import the `postman_collection.json` file into Postman to test all APIs.

---

## 🧪 Sample Data

### Hotels Table
| City      | Hotels Count |
|-----------|--------------|
| Mumbai    | 3            |
| Delhi     | 3            |
| Goa       | 3            |
| Bangalore | 3            |
| Jaipur    | 2            |
| Kochi     | 1            |
| Chennai   | 1            |
| Shimla    | 1            |
| Manali    | 1            |

### Markups Table
| City      | Markup |
|-----------|--------|
| Mumbai    | 10%    |
| Delhi     | 8%     |
| Goa       | 15%    |
| Bangalore | 7%     |
| Jaipur    | 12%    |

**Cities with Default 5% Markup:** Kochi, Chennai, Shimla, Manali

---

## 📝 Error Handling

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Description of success",
  "data": {}
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Description of error"
}
```

---

## 👤 Author

Developed as part of the Goodweeks Tourism Backend Developer Assignment.

---

## 📄 License

ISC

