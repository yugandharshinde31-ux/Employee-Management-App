package com.excelr.controller;

import java.util.Collections;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.entity.LoginRequest;
import com.excelr.entity.User;
import com.excelr.service.UserService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
public class UserController {

	
	private UserService userService;
	
	
	public UserController(UserService userService)
	{
		this.userService = userService;
	}
	
	@GetMapping("/getUsers")
	public List<User> getUsers()
	{
		return userService.getUsers();
	}
	
	
	@GetMapping("/user/{id}")
	public User getUserById(@PathVariable Integer id)
	{
		return userService.getUser(id);
	}
	
	@PostMapping("/register")
	public ResponseEntity<User> newUser(@RequestBody User user)
	{
		User newUser = userService.addUser(user);
		
		return ResponseEntity.status(HttpStatus.CREATED).body(newUser);
	}
	
	
	@PutMapping("/user/{id}")
	public User updateUser(@RequestBody User user)
	{
		return userService.updateUser(user);
	}
	
	
	
	@DeleteMapping("/delete/{id}")
	public  void deleteUser(@PathVariable Integer id)
	{
		userService.deleteUser(id);
	}
	
	

@PostMapping("/login")
public ResponseEntity<String> login(
        @RequestBody LoginRequest loginRequest,
        HttpServletRequest request) {

    try {

        User user = userService.authenticate(
                loginRequest.getUsername(),
                loginRequest.getPassword()
        );

        Authentication authentication =
                new UsernamePasswordAuthenticationToken(
                        user.getUsername(),
                        null,
                        Collections.emptyList()
                );

        SecurityContext securityContext =
                SecurityContextHolder.createEmptyContext();

        securityContext.setAuthentication(authentication);

        SecurityContextHolder.setContext(securityContext);

        request.getSession(true).setAttribute(
                HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
                securityContext
        );

        return ResponseEntity.ok("Login Successful");

    } catch (BadCredentialsException |
             UsernameNotFoundException e) {

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Invalid username or password");
    }
}

	
	
}
