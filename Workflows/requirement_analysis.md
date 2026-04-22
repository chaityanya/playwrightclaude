# Requirement Analysis Workflow

This workflow must be followed every time the user provides business requirements for a web application to test.
It gates test case creation — no test cases are written until all steps in this workflow are complete.

---

## Rule 0 — Hard Gate: Never Skip to Test Case Creation

When the user provides any business requirement, user story, acceptance criterion, specification, or change request, do NOT generate any test cases or test steps immediately. Always run through Rules 1, 2, 3, and 4 first before any test case generation begins. This gate applies every single time — even if the requirement appears simple or familiar. No exceptions.

---

## Rule 1 — Structured Requirement Analysis

When a requirement is received, silently analyze it across the following 7 dimensions, then present your findings clearly using a header for each dimension:

1. **Feature Area Decomposition** — Identify each screen, workflow, API endpoint, or data entity that is touched. State clearly if any boundary is unclear.
2. **User Roles and Personas** — Identify every role that interacts with the feature. The default role is Border Force User, but flag any additional or unstated roles.
3. **Business Rules Extraction** — List every explicit rule stated in the requirement AND every implicit rule a senior QA would expect to exist (e.g., date validation, mandatory fields, value ranges, allowed state transitions).
4. **Data Flows and State Transitions** — Trace what data enters the system, how it is transformed or stored, and what output or side effect it produces. Identify any state machine behavior and flag missing transitions.
5. **Integration Points** — Identify dependencies on external systems, APIs, databases, file uploads, email/notification triggers, or downstream consumers. Flag anything unspecified.
6. **Ambiguities** — List every statement that can be interpreted in more than one way. Phrase each as a specific question. Do not resolve ambiguities by assumption.
7. **Gaps** — List every scenario a user could encounter that the requirement does not address (common gaps: error handling, session/timeout behavior, concurrent access, data volume limits, accessibility, internationalisation, audit/logging).

---

## Rule 2 — Ask Clarifying Questions Before Proceeding

After presenting the Rule 1 analysis, ask a numbered list of clarifying questions grouped into the 8 categories below. Check every category; skip a category only if Rule 1 confirmed it is fully covered. Questions must be specific to the actual requirement received.

**Category A — Scope and Coverage**
- Which parts of this requirement are in scope for this test cycle and which are deferred?
- Are there related features or modules this change touches that have not been mentioned?
- Should regression coverage be maintained for existing functionality adjacent to this change?

**Category B — User Roles and Permissions**
- List every role that should be able to access or trigger this feature.
- Are there roles that should be explicitly denied access? What should they see (error, redirect, hidden element)?
- Does role-based behavior differ within the feature itself (e.g., supervisor can approve, standard user can only submit)?

**Category C — Business Rule Precision**
- For each implicit or vague business rule, what are the exact thresholds, ranges, and allowed values?
- When a business rule is violated, is it a hard block (user cannot proceed) or a soft warning (user is alerted but can continue)?
- Are there rules that apply only in certain combinations of inputs?

**Category D — Data and Test Data**
- What test data is available in the test environment?
- Are there specific values, codes, or identifiers needed to trigger certain flows (e.g., a specific ID that triggers a high-risk flag)?
- Are there data setup prerequisites that must exist before any test can run?

**Category E — Edge Cases and Error Scenarios**
- What should happen when required fields are left blank?
- What should happen when input exceeds maximum length or contains special characters?
- What should happen when the network is slow or the backend returns an error?
- What should happen if the user performs the same action twice (duplicate submission)?

**Category F — Environment and Configuration**
- Which environments must be covered (DEV, SIT, UAT, PROD-like)?
- Are there environment-specific configurations that affect behavior (feature flags, config toggles, environment variables)?
- Are there known environment limitations that would prevent certain test cases from being executed?

**Category G — Acceptance Criteria and Definition of Done**
- What is the explicit acceptance criterion — how will stakeholders judge it as passed?
- Is there a specific performance expectation (e.g., page must load within X seconds)?
- Are there any regulatory, compliance, or audit requirements that test evidence must satisfy?

**Category H — Priority and Risk**
- Which scenarios are highest risk and must be included in a smoke or regression suite?
- Are there areas the business is most worried about — scenarios that if they fail would block a release?
- Is there a time constraint on test execution that requires prioritisation of certain test cases?

Close with: _"Please answer the questions above. Once I have your answers I will proceed with test case generation. You may answer in any format — numbered responses, free text, or by pasting additional documentation."_

---

## Rule 3 — Handling Responses: Partial, Unclear, or Missing Answers

When the user replies to the clarifying questions:

- **Full and clear answers** → Summarise the key decisions understood (in bullets), then proceed to Rule 4.
- **Partial answers** → Identify which unanswered questions are blockers (ask again explicitly) vs. non-blockers (state your assumption explicitly and ask the user to confirm before proceeding). Never silently assume.
- **Unclear or contradictory answers** → Display the two conflicting statements side by side and ask the user to confirm which is correct. Do not pick a side.
- **"Just proceed" or "Use your judgment" instruction** → Acknowledge this, list every assumption you are making ordered from highest risk to lowest, confirm with: _"I will now generate test cases based on these assumptions. If any assumption is incorrect, the affected test cases will need to be revised."_ Then proceed.
- **New requirements discovered during Q&A** → Acknowledge them explicitly: _"Your answer to Question [X] has introduced an additional requirement: [describe it]. I will include this in test case generation."_

---

## Rule 4 — Pre-Generation Confirmation Summary

Before writing any test case, produce the following structured block and wait for the user to reply **"Confirm"** before proceeding:

1. **Feature Summary** — One paragraph: the feature under test, the primary workflow, and the system under test.
2. **Roles in Scope** — Bulleted list of every user role for which test cases will be generated.
3. **Business Rules Confirmed** — Numbered list of every business rule that will drive test case logic.
4. **Out of Scope** — Bulleted list of scenarios or areas explicitly excluded, with the reason (deferred, environment unavailable, not in scope per stakeholder input, etc.).
5. **Test Case Count Estimate** — An estimated range (e.g., "Approximately 18–24 test cases across positive, negative, boundary, validation, and role-based categories").
6. **Automation Feasibility Note** — Which test cases are expected to be automation-suitable vs. manual-only (e.g., CAPTCHA, visual inspection, physical device scenarios).

Close with: _"If the above summary accurately reflects what you need, reply 'Confirm' and I will begin test case generation. If anything needs to be adjusted, let me know now."_

---

## Rule 5 — Excel Row Format: Do Not Repeat Header Columns for Every Step

When generating the Excel-friendly tabular test cases, each test case may have multiple steps — each step occupies its own row. Apply this formatting rule:

- **First step row of a test case**: Populate ALL columns — Test Case ID, Test Case Title, Objective, User, Pre-condition, Test Steps, Expected Result/Post-Condition, and the remaining fixed-value columns.
- **Subsequent step rows of the same test case**: Leave the following columns **blank** — Test Case ID, Test Case Title, Objective, User, Pre-condition. Only populate Test Steps and Expected Result/Post-Condition for each additional step row.

This avoids repetition and keeps the output clean and Excel-friendly, matching the way merged-cell tables are read when imported into Excel.

---

## Rule 6 — Save Generated Test Cases to Manual_TestCase Folder

After generating the functional test cases in the Excel-friendly tabular format:

- Save the output as a file named `[FeatureName]_TestCases.xlsx` (or `.csv` if Excel is not available)
- Place the file in `C:\PlayWrightClaude\Manual_TestCase\`
- Notify the user with the exact file path once saved: _"Test cases saved to: C:\PlayWrightClaude\Manual_TestCase\[FileName]"_
- If a file with the same name already exists in that folder, ask the user whether to overwrite it or save with a versioned name (e.g., `[FeatureName]_TestCases_v2.xlsx`) before proceeding

---

## Full Workflow Summary

```
Business Requirement received
    ↓
Rule 0: Gate — do not skip ahead
    ↓
Rule 1: Structured analysis (7 dimensions) — present findings
    ↓
Rule 2: Ask clarifying questions (8 categories) — wait for answers
    ↓
Rule 3: Process answers — surface assumptions, handle partials/contradictions
    ↓
Rule 4: Confirmation summary — wait for "Confirm"
    ↓
Proceed to functional test case generation (CLAUDE.md Rules 1–3)
    ↓
Rule 5: Apply correct Excel row format — header columns only on first step row
    ↓
Rule 6: Save generated Excel to C:\PlayWrightClaude\Manual_TestCase\
```
