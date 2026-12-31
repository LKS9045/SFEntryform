Feature: EntryForm Application Validation

  Background:
    Given User is logged in to Salesforce
    And User opens a published sponsor application
    And User opens the application link

  @negative
  Scenario: Verify required student information
    When User leaves required student information empty
    And User clicks Next
    Then Required student information validation should be displayed

  @negative
  Scenario: Verify invalid student email
    When User enters an invalid student email
    And User continues the application
    Then Invalid email validation should be displayed

  @negative
  Scenario: Verify required sponsor questions
    When User completes student information
    And User leaves required sponsor questions empty
    And User clicks Next
    Then Required sponsor question validation should be displayed

  @negative
  Scenario: Verify required signature
    When User completes all required application information
    And User leaves the application signature empty
    And User submits the application
    Then Required signature validation should be displayed

