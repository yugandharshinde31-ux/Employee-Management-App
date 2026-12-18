package com.excelr.service;

import java.util.List;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.excelr.entity.User;
import com.excelr.repo.UserRepository;

@Service
public class UserService {
	

	private final UserRepository userRepository;
	private final BCryptPasswordEncoder bCryptPasswordEncoder;
	
	public UserService(UserRepository userRepository , BCryptPasswordEncoder bCryptPasswordEncoder)
	{
		this.userRepository = userRepository;
		this.bCryptPasswordEncoder = bCryptPasswordEncoder;
	}

	
	// to do add,delete,update of user at registration
	public List<User> getUsers()
	{
		return userRepository.findAll();
	}
	
	public User getUser(Integer id)
	{
		return userRepository.findById(id).orElse(null);
	}
	
	public User addUser(User user)
	{
		user.setPassword(bCryptPasswordEncoder.encode(user.getPassword()));
		return userRepository.save(user);
	}
	
	public void deleteUser(Integer id)
	{
		userRepository.deleteById(id);
	}
	
	public User updateUser(User user)
	{
		return userRepository.save(user);
	}
	


public User authenticate(String username, String password) {

    User user = userRepository.findByUsername(username);

    if (user == null) {
        throw new UsernameNotFoundException("User not found");
    }

    if (!bCryptPasswordEncoder.matches(password, user.getPassword())) {
        throw new BadCredentialsException("Wrong password");
    }

    return user;
}
	
	
}
