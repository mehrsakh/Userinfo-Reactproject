README.md
# User Info Cards

A simple React project that displays user information as modern, stylish cards.

## Features
- Display multiple cards with different user info (name, city, age)
- Modern **glassmorphism** design with soft shadows
- Hover effects with smooth animation
- Cards arranged side by side using Flexbox
- Uses **CSS Modules** for scoped, conflict-free styling



## Project Structure


src/
├── App.jsx # Main component displaying the cards
├── App.module.css # Styles for the container
├── components/
│ ├── UserInfo.jsx # User card component
│ └── UserInfo.module.css # Styles for the user card
└── index.js # Entry point of the app


## Installation & Usage
1. Clone the repository:
```bash
git clone https://github.com/yourusername/user-info.git


Navigate to the project folder:

cd user-info


Install dependencies:

npm install


Start the development server:

npm run dev


Open your browser at http://localhost:3000

How to Use

Open App.jsx

Add or modify <UserInfo /> components with props:

<UserInfo name="John" city="New York" age={30} />

Customization

Change card styles in UserInfo.module.css

Adjust container layout in App.module.css

Modify the gradient background or avatar style as desired
