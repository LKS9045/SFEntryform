Feature: EntryForm Testing Information

  Background:
    Given User is logged in to Salesforce
    And User opens a published sponsor application
    And User opens the application link

  @regression
  Scenario: Complete PSAT testing information
    When User completes the student information
    And User completes the high school information
    And User answers the October 2025 PSAT question
    And User answers whether the PSAT was taken at the regular high school
    Then Testing information should be saved correctly

  @negative
  Scenario: Verify required PSAT question
    When User completes the student information
    And User completes the high school information
    And User leaves the required PSAT question unanswered
    And User clicks Next
    Then Required testing information validation message should be "Complete this field"