# Assignment 1: BMI Calculator with Routing in Node.js

**Name:** [YOUR NAME]
**Group:** SE-2509

## Objective
To learn Node.js routing and HTTP request handling by building a BMI calculator with Express.

## How to run
    npm install
    npm start
Then open http://localhost:3000

## Files
- `server.js` – server, middleware and routes
- `bmi.js` – validation, BMI formula, categories
- `page.js` – HTML page
- `style.css` – design

## Steps

### Step 1: Server setup
I created the project, installed Express and started the server on port 3000.

![Server running](screenshots/1.png)

### Step 2: Form
`GET /` shows the form for weight (kg) and height (m).

![Form](screenshots/2.png)

### Step 3: BMI result
`POST /calculate-bmi` calculates BMI = weight / height² and shows the category with a color.

![Result](screenshots/3.png)

### Step 4: Validation
Each field is checked in the browser and on the server. The error appears under the wrong field.

![Error](screenshots/4.png)

## Summary
I set up an Express server, added GET and POST routes, separated the BMI logic into its own file and styled the page. I learned how form data is sent to the server and why the server must check it. I also added a New Year’s design for a festive mood.
