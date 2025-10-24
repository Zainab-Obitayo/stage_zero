# Express Cat Profile API

This project is a RESTful API built with Express that provides user profile information along with a random cat fact from the Cat Facts API.

## Features

- Dynamic profile endpoint at `/me` that returns user information.
- Fetches a random cat fact from the Cat Facts API.

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/Zainab-Obitayo/express-cat-profile-api.git
   ```

2. Navigate to the project directory:
   ```
   cd express-cat-profile-api
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file based on the `.env.example` file and add your environment variables.

## Usage

To start the server, run:
```
npm start
```

The server will be running on `http://localhost:3000`.

## Endpoints

- `GET /me`: Returns user profile information along with a random cat fact.

## Error Handling

The API includes error handling middleware to format errors into a JSON response.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

