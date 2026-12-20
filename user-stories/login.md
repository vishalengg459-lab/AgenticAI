Application: [SauceDemo](https://www.saucedemo.com/?utm_source=chatgpt.com)
Module: Login
Feature: User Authentication
1. Objective
Verify that users can successfully log in to the SauceDemo application using valid credentials and that appropriate validation messages are displayed for invalid or missing credentials.
2. Acceptance Criteria
AC01 – Successful login with valid credentials
- Given the user is on the SauceDemo login page.
- When the user enters a valid username and password.
- And clicks the Login button.
- Then the user should be successfully authenticated.
- And the user should be redirected to the Products page.
- And the Products heading should be displayed.

AC02 – Login with invalid username
- Given the user is on the login page.
- When the user enters an invalid username and a valid password.
- And clicks Login.
- Then the user should remain on the login page.
- And an appropriate error message should be displayed.

AC03 – Login with invalid password
- Given the user is on the login page.
- When the user enters a valid username and an invalid password.
- And clicks Login.
- Then the user should remain on the login page.
- And an appropriate error message should be displayed.

AC04 – Login with both invalid credentials

- Given the user is on the login page.
- When the user enters an invalid username and password.
- And clicks Login.
- Then the login should fail.
- And an appropriate authentication error message should be displayed.

AC05 – Login with empty username
- Given the user is on the login page.
- When the user leaves the username field empty.
- And enters a valid password.
- And clicks Login.
- Then the login should fail.
- And an error message indicating that the username is required should be displayed.

AC06 – Login with empty password
- Given the user is on the login page.
- When the user enters a valid username.
- And leaves the password field empty.
- And clicks Login.
- Then the login should fail.
- And an error message indicating that the password is required should be displayed.

AC07 – Login with both fields empty
- Given the user is on the login page.
- When the user leaves both username and password fields empty.
- And clicks Login.
- Then the login should fail.
- And an appropriate validation message should be displayed.

AC08 – Password masking
- Given the user is on the login page.
- When the user enters a password.
- Then the password characters should be masked.
- And the actual password should not be visible in plain text.

AC09 – Locked-out user
- Given the user is on the login page.
- When the user enters the locked-out user's credentials.
- And clicks Login.
- Then the login should fail.
- And an appropriate locked-out user message should be displayed.

AC10 – Error message dismissal
- Given an error message is displayed after an unsuccessful login.
- When the user clicks the error message close icon.
- Then the error message should disappear.
- And the user should remain on the login page.
3. Test Data
The following credentials are available for testing. 
saucelabs-training.github.io+1

Username	Password	Expected Result
standard_user	secret_sauce	Successful login
locked_out_user	secret_sauce	Login rejected
problem_user	secret_sauce	Successful login
performance_glitch_user	secret_sauce	Successful login
error_user	secret_sauce	Successful login
visual_user	secret_sauce	Successful login