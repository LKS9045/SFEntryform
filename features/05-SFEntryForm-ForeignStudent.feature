Feature: EntryForm Application for Foreign Student

  Background:
    Given User is logged in to Salesforce

  @regression
  Scenario Outline: Submit foreign student application
    Given User opens the form for sponsor "<SponsorCode>"
    When User opens the application link
    And User completes the eligibility questions
    And User enters foreign student information
    And User enters foreign address
    And User selects Outside US as high school type
    And User completes foreign high school information
    And User completes sponsor-specific questions for "<SponsorCode>"
    And User completes the application signature
    And User submits the application
    Then Application submission confirmation should be displayed

    Examples:
      | SponsorCode |
      | S987        |

  @negative
  Scenario: Submit foreign application without City
    Given User opens a published sponsor application
    When User enters foreign student information
    And User leaves the country empty
    And User clicks Next
    Then the City required validation message should be "Complete this field"

  @negative
  Scenario: Submit foreign application without required high school information
    Given User opens a published sponsor application
    When User completes foreign student information
    And User selects Outside US as high school type
    And User leaves required foreign high school information empty
    And User clicks Next
    Then the foreign high school validation message should be "Required Filed Missing"