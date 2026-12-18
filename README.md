## Overview

This is my geography online quiz consisting of 10 multi-choice questions from the Open Trivia DataBase. This README covers all essential areas about the quiz and its development.

## Introduction

This geography quiz game will allow people with geography interests to test their knowledge and maybe even learn something new. It's also great for people less well versed in geography to see how they do even though it's not their main subject. Visitors to this website can quickly and easily start the game and since the questions randomly sorted, it will provide a different expeince each time while ensuring subject knoweldge is strong.

## Features
This is a Single Page Application (SPA) meaning everything is rendered on a single page to save performance.

- Before starting their is an introduction page overviewing what to do and how the questionnaire is laid out
- Question navigation consisting of a previous and next button to move between questions as well a index navigation button in case the user wishes to come back to a question they will answer later
- Each page has a multi-choice question consisintg of 4 options, a title showing the question and a header showing the difficulty of the question
- At the end of the questionnaire the use can see their results on how well they did as well as the correct answers if needs be
  

<details>
  <summary>
  Screenshots
  </summary>
  <img width="645" height="587" alt="Intro page" src="https://github.com/user-attachments/assets/909f9564-5e43-4c8e-95d4-38b5abec7832" />
    <img width="524" height="518" alt="Example of submit button" src="https://github.com/user-attachments/assets/cb863dfb-1342-4ddd-b74b-fba08514d8c2" />
    <img width="842" height="467" alt="Quiz results" src="https://github.com/user-attachments/assets/b110de44-0f07-4075-a301-e07ed73550c5" />
</details>

## Validation

A lighthouse analysis was run to measure the performance of the app and while changes were made to improve performance 55% was reached when inspecting.

Additionally, unit tests were performaned to ensure the functionality works as intended without issues.

<details>
  <summary>
  Screenshots
  </summary>
    <img width="413" height="389" alt="Performance and accessibility before changes" src="https://github.com/user-attachments/assets/8d9713b4-730a-4169-bebb-889ef1d20196" />
    <img width="415" height="77" alt="UnitTestValidation" src="https://github.com/user-attachments/assets/939d51d0-f6fd-4f66-a76a-d8df96724088" />
    <img width="133" height="337" alt="Example of unit test files" src="https://github.com/user-attachments/assets/0f62c6c1-e53d-404a-a002-4bed25cf7d02" />
</details>

## Technology Used

- React
- Vite
- HTML
- JavaScript
- CSS
- VScode
- Git
- GitHub

## Credits
Developed by me and inspired by the CoolMaths

My website was deployed [here](https://virtualvortex.github.io/Online_Quiz/) using GitHub Actions

This was done with help from this [tutorial](https://vite.dev/guide/static-deploy.html#github-pages) 
