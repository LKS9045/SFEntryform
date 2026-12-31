Feature: Salesforce Answers

  Background:
    Given User is logged in to Salesforce

  @regression
  Scenario: Verify student application answers
    Given User opens the submitted student record
    When User opens the Answers section
    Then Student information answers should match the submitted application
    And High school answers should match the submitted application
    And Testing information answers should match the submitted application

  @regression
  Scenario Outline: Verify sponsor-specific answers
    Given User opens the submitted student record
    When User opens the Answers section
    Then Sponsor answers for "<SponsorCode>" should match the submitted application

    Examples:
      | SponsorCode |
      | S275        |
      | T079         |