# Week 10: Meet React — Component-Based Web Development

## Project Overview

**Role:** Junior Front-End Developer  
**Project:** Community Connect React Service Directory

Briefly describe what you refactored and added.

I was able to update the community connect website using Reat. I created reusable service cards and added filters for health, community service, and housing. Users can click on the buttons now to find which services they need.

---

# React Decisions

Document approximately three meaningful React decisions.

## Decision 1

**React Concept:**  
Componemts and Props

**Used For:**  
A reusable ServiceCard component and used props to display different service information.

**Why It Helps:**  
It would save time because I wouldn't have to write the same code over and over.

## Decision 2

**React Concept:**  
State and events

**Used For:**  
Used useState() and onClick to let users select a service category

**Why It Helps:**  
React remembers which category is selected and updates a service category.

## Decision 3

**React Concept:**  
List rendering and filtering

**Used For:**  
Used filter() and map() to display the services from the supplied array.

**Why It Helps:**  
It makes the code shorter and easier to manage because React creates the cards automatically.

---

# React Reflection

Write approximately **75–100 words** responding to:

> How is working with React components different from manipulating the DOM directly as you did in Week 8? What seems easier, and what seems more complex?

React are different from directly changing the DOM because it lets me organize the page into a reusable piece. It's easier to create one service card and reuse it for different services. It also updates the page when the selected filter changes. Although, React is more complex because I had to learn about components, props, state, and the JSX. I do find React pretty useful with websites with repeated content and interactive features.

---

# Testing Notes

- [x] `npm install` completed successfully
- [x] `npm run dev` runs the project
- [x] ServiceCard is reusable
- [x] Services render from the supplied array
- [x] Every rendered service uses a stable key
- [x] All filter works
- [x] Health filter works
- [x] Housing filter works
- [x] Community filter works
- [x] Active filter is visually clear
- [x] Active filter uses an accessible programmatic state
- [x] Keyboard interaction works
- [x] Browser console has no unresolved warnings/errors
- [x] `npm run build` completes successfully

---

# Final Handoff Check

- [x] My project folder is named `week10-react`
- [x] I used the supplied React/Vite project
- [x] `ServiceCard.jsx` exists
- [x] I used props
- [x] I used `map()`
- [x] I used stable keys
- [x] I used `useState()`
- [x] I used React event handling
- [x] I used native buttons for filters
- [x] `node_modules` is not committed
- [x] My README is complete
- [x] I committed and pushed the completed project
