Feature: Log in
  As a Student
  I want to log in to StudyHub with my email and password
  So that I can see my dashboard

  Scenario: Successful login with valid credentials
    Given the email address of "Kristine" is confirmed
    And the student is on the login page
    When the student enters "kristine@example.com" and "Secret123"
    And the student presses "Log in"
    Then the student is redirected to the dashboard

  Scenario Outline: Login is rejected for wrong credentials
    Given the email address of "Kristine" is confirmed
    And the student is on the login page
    When the student enters "<email>" and "<password>"
    And the student presses "Log in"
    Then the login is rejected with message "Invalid email or password"
    And the student remains on the login page

    Examples:
      | email                | password      |
      | kristine@example.com | WrongPass999  |
      | unknown@example.com  | Secret123     |

  Scenario: Login is rejected when the email address is not confirmed
    Given the email address of "Antonio" is not confirmed
    And the student is on the login page
    When the student enters "antonio@example.com" and "Secret123"
    And the student presses "Log in"
    Then the login is rejected with message "Please confirm your email address before logging in"
    And the student remains on the login page

  Scenario: Login is blocked after five wrong attempts
    Given the email address of "Ergens" is confirmed
    And the student is on the login page
    When the student makes 4 failed login attempts for "ergens@example.com"
    And the student enters "ergens@example.com" and "WrongPass5"
    And the student presses "Log in"
    Then the login is blocked with message "Account locked due to too many failed attempts. Try again in 10 minutes."
    And the student remains on the login page
