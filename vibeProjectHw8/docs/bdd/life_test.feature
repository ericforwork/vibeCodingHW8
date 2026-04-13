Feature: Life Scenario Financial Personality Test
  As a stressed white-collar worker
  I want to take a lifestyle-based quiz
  So that I can understand my financial personality without confusing jargon

  Scenario: User completes the quiz with consistent conservative answers
    Given the user has started the personality quiz
    When the user answers 15 questions with "Preserve budget" and "Avoid risk" options
    Then the system should categorize the user as "Conservative Guardian"
    And the results page should show "Capital Preservation" focus
    And an analysis poster should be generated

  Scenario: User provides highly contradictory answers
    Given the user has started the personality quiz
    When the user answers some questions as "High Risk" and others as "Extreme Safety"
    Then the system should detect high variance in risk-taking
    And the results page should explain the "Uncertainty"
    And the system should invite the user for a precision re-test

  Scenario: User adjusts the recommended configuration
    Given the user is on the result page categorized as "Moderate Explorer"
    When the user moves the adjustment slider to "Higher Risk"
    Then the asset allocation percentages should update in real-time
    And the refinement feedback should be saved to the profile
