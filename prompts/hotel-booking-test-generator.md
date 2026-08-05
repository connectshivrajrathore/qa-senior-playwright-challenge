# Hotel Booking Test Case Generator

## Purpose

This prompt generates a comprehensive test-case matrix for the hotel room reservation workflow.

It focuses on the booking flow that begins after a guest selects check-in and check-out dates and proceeds to the reservation form (First Name, Last Name, Email, and Phone).

## Why I Chose This Prompt

Due to the scope and time constraints of the assignment, I automated the primary booking journey and API validation first.

Rather than leaving the remaining booking form unaddressed, I created this AI prompt to demonstrate how Generative AI can accelerate QA activities by:

- Identifying missing test coverage
- Generating comprehensive manual test cases
- Producing negative and boundary scenarios
- Supporting faster test design before automation begins

This demonstrates how AI can complement traditional automation rather than replace it.

---

## Objective

You are a Senior QA Automation Engineer.

Generate comprehensive test cases for the following feature.

### Requirements

Generate:

- Functional Test Cases
- Negative Test Cases
- Boundary Value Test Cases
- UI Validation
- API Validation
- Accessibility Checks
- Security Test Cases
- Performance Considerations

Each test case must contain:

- Test Case ID
- Title
- Preconditions
- Test Steps
- Expected Result
- Priority

Return the results in a Markdown table.

---

## Feature

A guest can:

- Browse hotel rooms
- View room details
- Select check-in and check-out dates
- View the booking price summary
- Reserve a room by entering:
  - First Name
  - Last Name
  - Email
  - Phone Number

Generate at least **20 comprehensive test cases**.