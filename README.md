# GoQuant – Playwright QA Automation Assignment

## Project Overview

This repository contains a Quality Assurance automation solution developed . The project validates critical user flows of a deliberately buggy web application using Playwright.

Target Application:
https://buggy.justtestit.org/

## Objectives

- Identify and document defects through manual testing
- Automate critical user journeys
- Validate functionality, usability, and responsiveness
- Provide recommendations for quality improvement

## Tools & Technologies

- Playwright
- JavaScript
- Playwright Test Runner
- Page Object Model (POM)
- JSON test data
- HTML Reporting

## Project Structure

pages/ – Page Object classes  
tests/ – Test scripts  
test-data/ – Test data files  
playwright.config.js – Configuration  
playwright-report/ – HTML reports

## Test Coverage

- Login validation
- UI visibility checks
- Responsive behavior
- Navigation flows

## How to Run

1. Install dependencies  
   npm install

2. Run tests  
   npx playwright test

3. View report  
   npx playwright show-report

## Strategy

Hybrid testing approach with risk-based prioritization. Manual testing used to identify defects before automation.

## Author

Muhammad Arshad
