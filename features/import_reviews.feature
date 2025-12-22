Feature: Import Reviews
  As a user, I want to import reviews from multiple platforms so that I can manage them in Feedspace.

  Scenario: Login and Import reviews from all platforms sequentially
    Given I navigate to the Feedspace sign-in page
    When I enter the email "test1234@mailinator.com"
    And I click on "Send Sign-In Code" button
    And I fetch the OTP from Mailinator for user "test1234"
    And I enter the retrieved OTP
    Then I should be logged in successfully
    And I should be redirected to the workspace
    And I should click on the button "Launch Workspace"
    Then I should be redirected to the dashboard

    # Import from Weblink
    When I click on the Import option
    And I navigate to the Import Reviews page
    And I select the import platform "Import from Web Link"
    And I read the JSON file, find the URL for platform "Weblink", and enter it into the URL text box
    And I click on the Import Reviews button
    Then I verify that the import success message appears

    # Import from Twitter
    When I select the platform "X (Twitter) Post"
    And I read the JSON file and enter the URL for "X (Twitter) Post"
    And I click on the Import Post button
    Then I verify that the import success message appears

    # Import from Facebook
    When I select the platform "facebookpost"
    And I read the JSON file and enter the URL for "facebookpost"
    And I click on the Import Post button
    Then I verify that the import success message appears

    # Import from Instagram
    When I select the platform "instagram Post"
    And I read the JSON file and enter the URL for "instagram Post"
    And I click on the Import Post button
    Then I verify that the import success message appears

    # Import from Threads
    When I select the platform "threads Post"
    And I read the JSON file and enter the URL for "threads Post"
    And I click on the Import Post button
    Then I verify that the import success message appears


    # Import from LinkedIn
    When I select the platform "linkedinPost"
    And I read the JSON file and enter the URL for "linkedinPost"
    And I click on the Import Post button
    Then I verify that the import success message appears

    # Import from YouTube
    When I select the platform "youtubevideo"
    And I read the JSON file and enter the URL for "youtubevideo"
    And I click on the Import Post button
    Then I verify that the import success message appears

    # Import from TikTok
    When I select the platform "tiktokvideo"
    And I read the JSON file and enter the URL for "tiktokvideo"
    And I click on the Import Post button
    Then I verify that the import success message appears

    # Import from Reddit Post
    When I select the platform "redditpost"
    And I read the JSON file and enter the URL for "redditpost"
    And I click on the Import Post button
    Then I verify that the import success message appears

    # Import from Reddit Comment
    When I select the platform "redditcomment"
    And I read the JSON file and enter the URL for "redditcomment"
    And I click on the Import Post button
    Then I verify that the import success message appears

    When I select the platform "Facebook Reviews"
    And I read the JSON file and enter the URL for "Facebook Reviews"
    And I click on the Import Post button
    Then I verify that the import success message appears
    And I close the import modal
    And I click on the Pages link
    And I click on the Create Page button
    And I select the first 5 reviews
    And I click on Save and Next button
    And I click on Save and Next button
    And I click on Save and Share button
