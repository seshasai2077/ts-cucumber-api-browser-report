Feature: API Response Validation

  Scenario: Get OAuth token
    Given I load test data for "Get OAuth Token"
    When I send the API request
    Then the response status should be 200
