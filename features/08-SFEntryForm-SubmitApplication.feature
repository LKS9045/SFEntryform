Feature: EntryForm Application Submission

  Background:
    Given User is logged in to Salesforce
    And User opens a published sponsor application
    And User opens the application link

  @regression
  Scenario: Verify Privacy Policy link
    When User navigates to the application submission page
    And User opens the Privacy Policy link
    Then Privacy Policy should open successfully

  @regression
  Scenario: Verify Terms of Use link
    When User navigates to the application submission page
    And User opens the Terms of Use link
    Then Terms of Use should open successfully

  @smoke
  Scenario: Submit a completed application
    When User completes all required application information
    And User completes the application signature
    And User submits the application
    Then Application submission confirmation should be displayed
    And Application confirmation number should be displayed