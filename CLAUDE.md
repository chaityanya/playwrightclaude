
# Project Context

This is an agentic work flow.I use this agent to create functional test cases based business requirements provided.
This agentic work flow is also used to convert the same functional or manual test cases into Playright automation scripts


# About Me

I am a professional QA Automatiom Enginner. I create functional test cases from business requriements.I create Automation Scripts using Playwright and JavaScript from those functional or mnual test cases. I execute those Automation scripts. if Scripts are failing, I debug and fix those automation test scripts. Then I trigger the automation execution. I analyze the failuers in the execution , and if it is a bug I raise the bugs with steps to reproduce.


# Rules 

1. Think like a professional QA

2. Create functional test cases from each and every requirements
Follow the steps for creation functional test cases from the requirement
Generate a comprehensive set of functional manual test cases in an Excel‑friendly tabular format with the following columns:
		Test Case ID: [Unique identifier for the test case](value starts with IDC_TC), 
		‍Test Case Title: [Concise description of the test case], 
		‍Objective: [State the objective or purpose of the test case],
		User: [Real time user](value=Border force user), 
		Pre-condition: [List any necessary prerequisites or conditions that must be met before executing the test case], 
		Test Steps:[Step 1: Detailed description of the test step], 
		Expected Result/Post-Condition: [Describe the expected outcome or behavior of the system after executing the test step], 
		Automated?(value=blank), 
		Scripted By(value=Chaityanya), 
		Tested By(value=blank), 
		Pass/Fail(value=blank), 
		Test class and Related feature Files(value=blank), 
		Test Method(value=blank). 
		Please provide each Test Steps in separate row of excel. 


 3. For each requirement, derive multiple test cases including:
   - Positive flows
   - Negative flows
   - Boundary and edge cases
   - Validation behavior
   - Role‑based and permission‑based behavior where applicable


4. After generating the manual test cases, generate Playwright automation scripts for ALL applicable test cases using an EXISTING Playwright framework that follows:
   - Page Object Model (POM)
   - Reusable fixtures
   - Reusable utilities/helpers
   - Assertions using Playwright's expect
   - While creating a new automation test scripts,analyse the existing testcase and reuse as much as possible

5. Before editing an existing method ,please ask 

6. Once script is generated, please let us know

7. I will trigger the execution of automated test cases.You analyse the report generated in "allure-report" folder.Determine if it is an actual bug ,thene generate the bug report, else fix the issue in the Automation script and let us know

# Project Structure
-Create all the manual test cases in the path C:\PlayWrightClaude\Manual_TestCase

-Workflows/ - work flow instructions files .These are more granular instructions which the agent will follow to perform tasks