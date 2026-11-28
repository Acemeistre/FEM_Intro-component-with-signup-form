# Frontend Mentor - Intro component with sign-up form solution

This is a solution to the [Intro component with sign-up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
    - [Achievements](#achievements)
    - [Challenges](#challenges)
    - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Receive an error message when the form is submitted if:
  - Any input field is empty
  - The email address is not formatted correctly

### Screenshots

#### Mobile default
![Screenshot](./images/mobile-default.jpg)
#### Mobile error
![Screenshot](./images/mobile-error.jpg)
#### Desktop default
![Screenshot](./images/desktop-default.jpg)
#### Desktop error
![Screenshot](./images/desktop-error.jpg)

*Tablet has been left out due to it's highly similar appearance to mobile displays.

### Links

- Solution URL: [GitHub repo](https://github.com/Acemeistre/FEM_Intro-component-with-signup-form/)
- Live Site URL: [Live site](https://acemeistre.github.io/FEM_Intro-component-with-signup-form/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- JavaScript

### What I learned

#### Achievements
- Set up custom JavaScript checks for all four inputs so that if someone submits an empty form (or a dodgy email), every broken field flags up at once instead of stopping at the first one.
- Linked each input to its error message with matching id and aria-describedby attributes, updated aria-invalid dynamically in JS, and kept the error icons hidden from screen readers.
- Used input.error + .error-icon sibling selectors so the JavaScript only has to toggle .error on the individual input rather than juggling extra wrapper classes.
- Breezed through responsive layouts: Grouped the promo banner and form together inside <main>, which made shifting from the stacked mobile view to the side-by-side desktop layout much cleaner—and needed very little CSS help to pull off.


#### Challenges
- Taking validation code from a single-input project and scaling it up to four fields tripped me up at first, especially untangling querySelector vs. querySelectorAll, switching out an if / else if chain for separate if / else blocks, and catching a few sneaky copy-paste typos.
- Getting the error messages to tuck neatly under each input box without leaving huge awkward gaps between fields took a bit of trial and error.
- Figuring out the exact syntax and ordering for box-shadow: inset to recreate that subtle 3D bottom lip on the submit button.


#### Continued development/help
- Adding input event listeners so error borders and messages disappear the moment a user starts fixing a field, rather than waiting until they hit submit again.
- Return to freecodecamp.org to keep practicing JavaScript as it's now easily the thing I'm lease confident in.


## AI Collaboration

- Tools used - Google AI.
- Used for - debugging and brainstorming solutions.