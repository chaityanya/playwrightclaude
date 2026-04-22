import fs   from 'fs';
import path from 'path';

const testData = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'TestData', 'TestData.json'), 'utf-8')
);

export function getTestData() {
  return testData;
}

// OrangeHRM — Add Employee
export function getEmployeeTestData(key) {
  return testData.orangeHRM.addEmployee[key];
}

// OrangeHRM — Employee Search
export function getSearchTestData() {
  return testData.orangeHRM.search;
}

// OrangeHRM — Employee to create then search for in TC_016
export function getSearchEmployeeData() {
  return testData.orangeHRM.addEmployee.searchEmployee;
}

// TC_017 — Employee to create for partial name autocomplete test
export function getPartialNameEmployeeData() {
  return testData.orangeHRM.addEmployee.partialNameEmployee;
}

// TC_018 — Employee to create then search for by Employee ID
export function getIdSearchEmployeeData() {
  return testData.orangeHRM.addEmployee.idSearchEmployee;
}

// TC_030 — Employee to create then update nationality on Personal Details
export function getNationalityEmployeeData() {
  return testData.orangeHRM.addEmployee.nationalityEmployee;
}

// TC_022 — Employment Status value for filter dropdown
export function getSearchEmploymentStatus() {
  return testData.orangeHRM.search.employmentStatus;
}

// TC_030 — Nationality value to set on Personal Details
export function getNationality() {
  return testData.orangeHRM.personalDetails.nationality;
}

// TC_009 — Boundary test: First Name exceeding 20-character limit (IBR-01)
export function getTC009EmployeeData() {
  return testData.orangeHRM.addEmployee.tc009Employee;
}

// Existing — Recruitment
export function getRecruitmentInputData(index = 0) {
  return testData.user.profile.Recruitment.RecordInput[index];
}

export function getRecruitmentOutputData(index = 0) {
  return testData.user.profile.Recruitment.RecordOutput[index];
}
