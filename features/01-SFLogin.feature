@login
Feature: Salesforce Login

  @successfulLogin
  Scenario: Login successfully and open Salesforce home page
    Given User navigate to the Salesforce login page
    When User enters a valid username
    And User clicks Next
    And User enters a valid password
    And User clicks the Login button
    Then Salesforce home page should be displayed

  Scenario: Open Salesforce login page
    Given User navigate to the Salesforce login page
    Then the Salesforce login page should be displayed

  Scenario: Verify User cannot login with empty username
    Given User navigate to the Salesforce login page
    When User enters an empty username
    And User clicks the Login button
    Then the login validation message should be "Error: Please enter your username."

  Scenario: Verify User cannot login with empty password
    Given User navigate to the Salesforce login page
    When User enters a valid username
    And User clicks the Login button
    And User enters an empty password
    And User clicks the Login button
    Then the login validation message should be "Error: Please enter your password."

  Scenario: Verify User cannot login with empty username and password
    Given User navigate to the Salesforce login page
    When User clicks the Login button
    Then the login validation message should be "Error: Please enter your username."

  Scenario: Verify User cannot login with invalid credentials
    Given User navigate to the Salesforce login page
    When User enters an invalid username
    And User clicks the Login button
    And User enters an invalid password
    And User clicks the Login button
    Then the invalid credentials error message should be "Error: Please check your username and password. If you still can't log in, contact your Salesforce administrator."