Feature: Salesforce Entry Forms

  Background:
    Given User is logged in to Salesforce

  @smoke
  Scenario: Verify submitted student appears in Entry Forms
    Given A student application was submitted successfully
    When User opens the Entry Forms tab
    And User searches for the submitted student
    Then Submitted student should be displayed
    And Submitted student should be associated with the correct sponsor

  @regression
  Scenario: Verify submitted student information
    Given User opens the submitted student record
    Then Student name should match the submitted application
    And Student email should match the submitted application
    And Student date of birth should match the submitted application
    And Student address should match the submitted application
    And Sponsor should match the submitted application

  @regression
  Scenario: Verify submitted high school information
    Given User opens the submitted student record
    Then High school name should match the submitted application
    And High school type should match the submitted application
    And High school code should match the submitted application