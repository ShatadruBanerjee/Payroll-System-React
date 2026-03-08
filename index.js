import calculateTax from './tax.js';
import { getEmployeeDetails } from './employee.js';

const employeeId = 1;
const employee = getEmployeeDetails(employeeId);

if (employee) {
  console.log("Employee Details:");
  console.log(`ID: ${employee.id}`);
  console.log(`Name: ${employee.name}`);
  console.log(`Salary: $${employee.salary}`);

  const tax = calculateTax(employee.salary);
  console.log(`Calculated Tax: $${tax}`);
} else {
  console.log(`Employee with ID ${employeeId} not found.`);
}