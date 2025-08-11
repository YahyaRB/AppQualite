package rb.richebois.AppQualite.security.services;

import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import rb.richebois.AppQualite.config.GlobalVariableConfig;
import rb.richebois.AppQualite.entity.User;
import rb.richebois.AppQualite.repository.UserRepository;


@Service
@AllArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {
	GlobalVariableConfig globalVariableConfig;
	UserRepository userRepository;

	@Override
	@Transactional
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		User user = userRepository.findByUsername(username)
				.orElseThrow(() -> new UsernameNotFoundException("User Not Found with username: " + username));
		globalVariableConfig.setUserConnected(user);
		return UserDetailsImpl.build(user);
	}

}
