package com.excelr.config;

import java.util.Collection;
import java.util.Collections;

import org.jspecify.annotations.Nullable;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.excelr.entity.User;

public class UserPrinciple implements UserDetails {
	private User user;
	
	public UserPrinciple(User user)
	{
		super();
		this.user = user;
	}

	@Override
	public Collection<? extends GrantedAuthority> getAuthorities() {
		return Collections.singleton(new SimpleGrantedAuthority("USER"));
	}

	@Override
	public @Nullable String getPassword() {
		
		return user.getPassword();
	}

	@Override
	public String getUsername() {
		
		return user.getUsername();
	}
	
	public boolean isAccountNonLocked()
	{
		return UserDetails.super.isAccountNonLocked();
	}
	
	public boolean isCredentialsNonExpired()
	{
		return UserDetails.super.isCredentialsNonExpired();
	}
	
	public boolean isEnabled()
	{
		return UserDetails.super.isEnabled();
	}

	
}
