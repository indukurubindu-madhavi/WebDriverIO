Feature: API Testing Using Restful API

  Scenario: Verify GET objects API
    Given I send a GET request to the objects API
    Then the API status should be 200
    And the response should return a list of objects
   

  Scenario: POST - Create object
    When I create a new object
    Then POST status should be 200
    

  Scenario: PUT - Update object fully
    When I create a new object
    And I update the object using PUT
    Then PUT status should be 200

  Scenario: PATCH - Update object partially
    When I create a new object
    And I update the object partially using PATCH
    Then PATCH status should be 200
   

  Scenario: DELETE - Delete object
    When I create a new object
    And I delete the object
    Then DELETE status should be 200
    