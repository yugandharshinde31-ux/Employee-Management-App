package com.excelr.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Employee;
import com.excelr.repo.EmployeeRepo;

@Service
public class EmployeeService {

	@Autowired
	private EmployeeRepo employeeRepo;
	
	// for creating employee details
	
	public Employee addEmployee(Employee employee)
	{
		return employeeRepo.save(employee);
	}
	
	// to read all employee details
	
	public List<Employee> getAllEmployee()
	{
		return employeeRepo.findAll();
	}
	
	
	// to get/read individual employee
	public Optional<Employee> getEmpById(Integer id)
	{
		return employeeRepo.findById(id);
	}
	
	//to update the existing employee
	
	public Employee updateEmployee(Employee employee)
	{
		Optional<Employee> empId= employeeRepo.findById(employee.getId());
		
		Employee emp = empId.get();
		
		emp.setName(employee.getName());
		emp.setDepartment(employee.getDepartment());
		emp.setSalary(employee.getSalary());
		
		return employeeRepo.save(emp);
	}
	
	//to delete the employee
	
	public Boolean deleteEmployeeById(Integer id)
	{
		employeeRepo.deleteById(id);
		return true;
	}
	
}
