package com.excelr.config;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.excelr.entity.User;
import com.excelr.repo.UserRepository;


@Service
public class MyUserDetailsService implements UserDetailsService{
	
	private final UserRepository userRepository;
	
	public MyUserDetailsService(UserRepository userRepository)
	{
		this.userRepository = userRepository;
	}

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		
		User user = userRepository.findByUsername(username);
		
		System.out.println("Security username : "+ username);
		
		if(user == null)
		{
			throw new UsernameNotFoundException("This user does not exist in the database");
		}
		
		System.out.println("User from DB = " + user);
		
		return new UserPrinciple(user);
	}

	
}
