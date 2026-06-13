# AI Interview Assistant

A simple Node.js-based interview preparation application that reads skills from a resume, asks relevant interview questions, calculates a score, and generates an interview report.

## Features

- Read skills from a resume file
- Ask interview questions based on skills
- Accept user answers
- Calculate interview score
- Generate interview report
- Save results to a text file

## Technologies Used

- Node.js
- JavaScript
- readline-sync
- File System (fs)

## Project Structure

```
AI_INTERVIEW_ASSISTANT/
│
├── app.js
├── resume.txt
├── result.txt
├── package.json
├── README.md
└── node_modules/
```

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Open the project folder:

```bash
cd AI_INTERVIEW_ASSISTANT
```

3. Install dependencies:

```bash
npm install
```

## Run the Project

```bash
node app.js
```

## Example Resume

```
Python
Machine Learning
Node.js
JavaScript
SQL
```

## Example Output

```
=== AI Interview Assistant ===

What is Node.js?
> Node.js is a JavaScript runtime environment.

What is Python?
> Python is a high-level programming language.

Interview Finished
Score: 5/5
```

## Generated Report

```
===== AI Interview Report =====

Name: Debadrita
Score: 5/5
Performance: Excellent
```

## Future Improvements

- PDF Resume Upload
- Web Interface using HTML/CSS
- AI-generated Interview Questions
- AI-based Answer Evaluation
- Database Integration

## Author

Debadrita Das
