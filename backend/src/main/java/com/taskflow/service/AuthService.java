package com.taskflow.service;

import com.taskflow.dto.AuthDtos.*;
import com.taskflow.entity.User;
import com.taskflow.exception.DuplicateEmailException;
import com.taskflow.repository.UserRepository;
import com.taskflow.security.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    public AuthResponse register(RegisterRequest req) {
        String email = req.email().trim().toLowerCase();
        if (users.existsByEmailIgnoreCase(email)) {
            throw new DuplicateEmailException("An account with this email already exists");
        }
        User u = new User();
        u.setName(req.name().trim());
        u.setEmail(email);
        u.setPassword(encoder.encode(req.password()));
        u = users.save(u);
        return new AuthResponse(jwt.generateToken(u.getEmail()), toDto(u));
    }

    public AuthResponse login(LoginRequest req) {
        User u = users.findByEmailIgnoreCase(req.email().trim())
                .orElseThrow(() -> new BadCredentialsException("bad"));
        if (!encoder.matches(req.password(), u.getPassword())) throw new BadCredentialsException("bad");
        return new AuthResponse(jwt.generateToken(u.getEmail()), toDto(u));
    }

    public static UserResponse toDto(User u) { return new UserResponse(u.getId(), u.getName(), u.getEmail()); }
}
