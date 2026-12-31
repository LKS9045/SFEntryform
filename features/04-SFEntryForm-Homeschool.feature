Feature: EntryForm Application for Homeschool Student

  Background:
    Given User is logged in to Salesforce

  @regression
  Scenario Outline: Submit a homeschool student application for a sponsor
    Given User opens the form for sponsor "<SponsorCode>"
    When User opens the application link
    And User completes the eligibility questions
    And User enters homeschool student information
    And User enters homeschool student address
    And User selects Homeschool as high school type
    And User completes homeschool information
    And User completes sponsor-specific questions for "<SponsorCode>"
    And User completes the application signature
    And User submits the application
    Then Application submission confirmation should be displayed

    Examples:
      | SponsorCode |
      | S275        |

  @negative
  Scenario: Submit homeschool application without required homeschool information
    Given User opens a published sponsor application
    When User completes the homeschool student information
    And User leaves required homeschool information empty
    And User clicks Next
    Then Required homeschool information validation should be displayed