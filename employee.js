export function getEmployeeDetails(id) {
  const employees = [
    { id: 1, name: "Shatadru", salary: 5000 },
    { id: 2, name: "Sayan", salary: 6000 },
  ];

  return employees.find(emp => emp.id === id);
}