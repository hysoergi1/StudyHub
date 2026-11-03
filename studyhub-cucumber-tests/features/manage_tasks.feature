Feature: Manage tasks
  As a Student
  I want to create tasks in StudyHub
  So that our study group can track deadlines and responsibilities

  Background:
    Given the student "Kristine" is logged in and on the task creation page

  Scenario: Create a task with a person responsible
    When the student enters the task title "Write Cucumber step definitions"
    And the student selects "Antonio" as the person responsible
    And the student enters the due date "2026-11-10"
    And the student presses "Save"
    Then the task "Write Cucumber step definitions" is saved with responsible "Antonio"
    And the message "Task saved successfully" is shown

  Scenario: Create a task without a person responsible
    When the student enters the task title "Review activity diagrams"
    And the student enters the due date "2026-11-12"
    And the student presses "Save"
    Then the task "Review activity diagrams" is saved with responsible "Unassigned"
    And the message "Task saved successfully" is shown

  Scenario: A task without a title is not saved
    When the student enters the due date "2026-11-10"
    And the student presses "Save"
    Then the message "Please enter a title" is shown
    And no task is saved
