README.md
# User Info Cards

A simple React project that displays user information as modern, stylish cards.



## Project Structure


src/
├── App.jsx # Main component displaying the cards
├── App.module.css # Styles for the container
├── components/
│ ├── UserInfo.jsx # User card component
│ └── UserInfo.module.css # Styles for the user card
└── index.js # Entry point of the app

Usage:

Add or modify <UserInfo /> components in App.jsx with props:

<UserInfo name="Alice" city="London" age={25} />
<UserInfo name="Bob" city="Paris" age={28} />

## Installation & Usage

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
