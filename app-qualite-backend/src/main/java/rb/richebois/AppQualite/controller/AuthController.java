package rb.richebois.AppQualite.controller;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import rb.richebois.AppQualite.entity.User;
import com.tutorial.message.ResponseMessage;
import com.tutorial.payload.request.LoginRequest;
import rb.richebois.AppQualite.payload.response.JwtResponse;
import rb.richebois.AppQualite.repository.RoleRepository;
import rb.richebois.AppQualite.repository.UserRepository;
import rb.richebois.AppQualite.security.jwt.JwtUtils;
import rb.richebois.AppQualite.security.services.UserDetailsImpl;
import rb.richebois.AppQualite.security.services.UserDetailsServiceImpl;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
  @Autowired
  AuthenticationManager authenticationManager;

  @Autowired
  UserRepository userRepository;

  @Autowired
  RoleRepository roleRepository;

  @Autowired
  PasswordEncoder encoder;

  @Autowired
  JwtUtils jwtUtils;
 @Autowired
  private UserDetailsServiceImpl userDetailsService;


  @PostMapping("/signin")
  public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
   User user=userRepository.findByUsername(loginRequest.getUsername()).get();
    Authentication authentication = authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));
    SecurityContextHolder.getContext().setAuthentication(authentication);
    String jwt = jwtUtils.generateJwtToken(authentication);
    UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
    List<String> roles = userDetails.getAuthorities().stream()
        .map(item -> item.getAuthority())
        .collect(Collectors.toList());
    if(userDetails.getSession().equals("Inactif")){
      return ResponseEntity.status(HttpStatus.EXPECTATION_FAILED).body(
              new ResponseMessage("Utlisateur inactif !!"));
    }
      String refreshToken = jwtUtils.generateRefreshToken(authentication);
      return ResponseEntity.ok(new JwtResponse(jwt,
                         userDetails.getId(),
                         userDetails.getUsername(),
                         userDetails.getEmail(),
                         userDetails.getNom(),
                         userDetails.getPrenom(),
                         userDetails.getService(),
                         userDetails.getSession(),
                         roles));
  }




}
