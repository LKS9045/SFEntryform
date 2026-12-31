Feature: Salesforce Forms

  Background:
    Given User is logged in to Salesforce

  @smoke
  Scenario: Navigate to the Salesforce Forms page
    When User navigates to the Forms page
    Then the Salesforce Forms list should be displayed

  @regression
  Scenario Outline: Search for a form
    Given User is on the Salesforce Forms page
    When User searches for form "<FormName>"
    Then the form "<FormName>" should be displayed in the list

    Examples:
      | FormName                                      |
      | 2027 Gates Industrial Corporation Foundation |
      | 2027 Bunge                                    |
      | 2027 GAF                                      |

  @regression
  Scenario Outline: Open a form and verify its details
    Given User is on the Salesforce Forms page
    When User searches for form "<FormName>"
    And User opens the form "<FormName>"
    Then the form details page should be displayed
    And the form name should be "<FormName>"
    And the sponsor should be "<Sponsor>"
    And the publish date should be "<PublishDate>"
    And the form status should be "<Status>"
    And the URL extension should be "<URLExtension>"

    Examples:
      | FormName                                      | Sponsor                                  | PublishDate | Status    | URLExtension |
      | 2027 Gates Industrial Corporation Foundation | Gates Industrial Corporation Foundation | 1/1/2026    | Published | gates-2027   |
      | 2027 Bunge                                    | Bunge North America, Inc.                | 1/1/2026    | Published | bunge-2027   |

  @regression
  Scenario: Verify the form application link
    Given User is on the Salesforce Forms page
    When User opens a form from the Forms list
    Then the application link should be displayed
    And the user friendly URL should be displayed
    And the URL extension should be displayed