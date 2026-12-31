Feature: EntryForm Application for US Student

  Background:
    Given User is logged in to Salesforce

  @smoke
  Scenario Outline: Submit a US student application for a sponsor
    Given User opens the form for sponsor "<SponsorCode>"
    When User opens the application link
    And User completes the eligibility questions
    And User enters US student information
    And User enters US student address
    And User enters high school information
    And User completes sponsor-specific questions for "<SponsorCode>"
    And User completes the application signature
    And User submits the application
    Then Application submission confirmation should be displayed

    Examples:
      | SponsorCode |
      | S987        |
      | T097        |
      | S006        |
      | S039        |
      | S137        |
      | S079        |
      | T067        |
      | S275        |
      | S279        |
      | T079        |

  @negative
  Scenario: Submit application without required student information
    Given User opens a published sponsor application
    When User opens the application link
    And User leaves required student information empty
    And User clicks Next
    Then Required student information validation should be displayed

  @negative
  Scenario: Enter invalid student email
    Given User opens a published sponsor application
    When User enters an invalid student email
    And User continues the application
    Then Invalid email validation should be displayed

  @negative
  Scenario: Leave required sponsor questions empty
    Given User opens a published sponsor application
    When User completes student information
    And User leaves required sponsor questions empty
    And User clicks Next
    Then Required sponsor question validation should be displayed