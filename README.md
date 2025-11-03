# Professional Portfolio - K. Sai Jasmitha

A clean, minimal, and professional portfolio website built with React, FastAPI, and MongoDB.

## 🚀 Features

- **Single Page Application**: Smooth scroll navigation with dedicated sections
- **Responsive Design**: Mobile-friendly and works across all devices
- **Dynamic Content**: Projects and skills fetched from MongoDB database
- **Contact Form**: Functional contact form with backend integration
- **Professional Design**: Monochrome color scheme with clean typography

## 📋 Sections

- **Home**: Hero section with introduction and social links
- **About**: Professional summary and key statistics
- **Education**: Academic background with scores and institutions
- **Skills**: Categorized skills with proficiency levels
- **Projects**: Showcase of development projects
- **Certifications**: Professional certifications
- **Contact**: Contact form and information

## 🛠️ Tech Stack

### Frontend
- React 19.0.0
- React Router DOM
- Axios for API calls
- Shadcn UI Components
- Lucide React Icons
- Sonner for toast notifications

### Backend
- FastAPI
- Motor (Async MongoDB driver)
- Pydantic for data validation
- Python 3.x

### Database
- MongoDB

## 📦 Installation

### Prerequisites
- Node.js and Yarn
- Python 3.8+
- MongoDB

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
# Set up .env file with MongoDB connection string
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

### Frontend Setup
```bash
cd frontend
yarn install
yarn start
```

## 🌐 Environment Variables

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_db
CORS_ORIGINS=*
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

## 📱 API Endpoints

- `GET /api/` - Health check
- `GET /api/projects` - Get all projects
- `GET /api/skills` - Get all skills
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact messages

## 🎨 Design

- **Color Scheme**: Monochrome (Black, White, Grays)
- **Typography**: Space Grotesk for headings, Inter for body text
- **Style**: Minimal, structured, corporate-friendly

## 👤 About Me

**K. Sai Jasmitha**
- Aspiring Full-Stack Developer
- BTech in Computer Science & Engineering - CGPA: 8.704/10
- Jain (Deemed-to-be University), Bangalore
- Expected Graduation: 2026

### Skills
- Programming: Python, Java
- Web Development: HTML, CSS, React.js, Node.js
- Databases: MySQL, MongoDB
- Data Structures & Algorithms
- Machine Learning & AI Basics

### Contact
- 📧 Email: saijasmitha06@gmail.com
- 📱 Phone: +91 7815938992
- 📍 Location: Anantapur, Andhra Pradesh, India

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

Built with modern web technologies and best practices for a professional portfolio experience
