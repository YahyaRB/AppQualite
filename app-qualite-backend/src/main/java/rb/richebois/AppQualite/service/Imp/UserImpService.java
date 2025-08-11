package rb.richebois.AppQualite.service.Imp;

import lombok.AllArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import rb.richebois.AppQualite.entity.Role;
import rb.richebois.AppQualite.entity.User;
import rb.richebois.AppQualite.payload.request.SignupRequest;
import rb.richebois.AppQualite.repository.UserRepository;
import rb.richebois.AppQualite.security.services.UserDetailsImpl;
import rb.richebois.AppQualite.service.UserService;

import org.springframework.data.domain.Pageable;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@AllArgsConstructor
@Service
public class UserImpService implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder encoder;
    private final JavaMailSender emailSender;

    @Override
    public void sendEmail(SimpleMailMessage message) {
        emailSender.send(message);
    }

    @Override
    public Optional<User> findUserResetPwdByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    @Override
    public User saveUser(SignupRequest signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getUsername())
                || userRepository.existsByEmail(signUpRequest.getEmail())) {
            return null;
        }

        User user = new User();
        user.setPassword(encoder.encode(signUpRequest.getPassword()));
        user.setUsername(signUpRequest.getUsername());
        user.setEmail(signUpRequest.getEmail());
        user.setNom(signUpRequest.getNom());
        user.setPrenom(signUpRequest.getPrenom());
        user.setSession(signUpRequest.getSession());
        user.setMatricule(signUpRequest.getMatricule());
        user.setService(signUpRequest.getService());

        return userRepository.save(user);
    }

    @Override
    public User updateUser(User user, long id) {
        return userRepository.findById(id).map(existingUser -> {
            existingUser.setMatricule(user.getMatricule());
            existingUser.setNom(user.getNom());
            existingUser.setPrenom(user.getPrenom());
            existingUser.setEmail(user.getEmail());
            existingUser.setRoles(user.getRoles());
            existingUser.setService(user.getService());
            existingUser.setUsername(user.getUsername());
            existingUser.setSession(user.getSession());
            return userRepository.save(existingUser);
        }).orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll(); // Tu peux filtrer ici selon les rôles si besoin
    }

    @Override
    public User finduserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    }

    @Override
    public Boolean deleteUser(Long id) {
        return userRepository.findById(id).map(user -> {
            user.getRoles().clear();
            userRepository.deleteById(id);
            return true;
        }).orElse(false);
    }

    @Override
    public Optional<User> findbyusername(String username) {
        return userRepository.findByUsername(username);
    }

    @Override
    public List<User> finuserbyrole(Pageable pageable, List<Role> roles) {
        return userRepository.findAllByRolesIn(roles);
    }

    @Override
    public void sessionUser(long id) {
        userRepository.findById(id).ifPresent(user -> {
            user.setSession(user.getSession().equals("Actif") ? "Inactif" : "Actif");
            userRepository.save(user);
        });
    }

    @Override
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public boolean findUsernameExiste(String username) {
        return userRepository.existsByUsername(username);
    }

    @Override
    public boolean findEmailExiste(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public void updatePassword(long id, String newPassword) {
        userRepository.findById(id).ifPresent(user -> {
            user.setPassword(encoder.encode(newPassword));
            userRepository.save(user);
        });
    }

    @Override
    public Optional<User> findUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public boolean isValidPassword(long id, String password) {
        return userRepository.findById(id)
                .map(user -> encoder.matches(password, user.getPassword()))
                .orElse(false);
    }

    @Override
    public boolean isActif(String username) {
        return userRepository.findByUsername(username)
                .map(user -> "Actif".equals(user.getSession()))
                .orElse(false);
    }

    @Override
    public String roleUserConnected(User user) {
        List<String> knownRoles = Arrays.asList("admin", "comptable", "consulteur", "Administration", "Chef Projet");

        return user.getRoles().stream()
                .map(Role::getName)
                .filter(knownRoles::contains)
                .findFirst()
                .orElse("caissier");
    }

    @Override
    public Optional<User> findUserByResetToken(String resetToken) {
        return userRepository.findByResetToken(resetToken);
    }

    @Override
    public boolean existsNomPrenom(String nom, String prenom) {
        return userRepository.existsByNomAndPrenom(nom, prenom);
    }

    @Override
    public boolean existsUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    @Override
    public boolean existsEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public boolean existsByMatricule(String matricule) {
        return userRepository.existsByMatricule(matricule);
    }

    @Override
    public boolean existsNomPrenomExcl(Long id, String nom, String prenom) {
        return userRepository.existsByNomAndPrenomAndIdNot(nom, prenom, id);
    }

    @Override
    public boolean existsUsernameExcl(Long id, String username) {
        return userRepository.existsByUsernameAndIdNot(username, id);
    }

    @Override
    public boolean existsEmailExcl(Long id, String email) {
        return userRepository.existsByEmailAndIdNot(email, id);
    }

    @Override
    public boolean existsByMatriculeAndIdNot(String matricule, Long id) {
        return userRepository.existsByMatriculeAndIdNot(matricule, id);
    }

    @Override
    public String getUsernameConnecte() {
//        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
//        if (authentication != null && authentication.isAuthenticated()
//                && authentication.getPrincipal() instanceof UserDetailsImpl) {
//            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
//            return userDetails.getUsername();
//        }
//        return "anonymous";
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()
                || authentication instanceof AnonymousAuthenticationToken) {
            System.out.println("⚠️ Aucun utilisateur connecté (anonymous)");
            return null;
        }

        String username = authentication.getName();
        System.out.println("✅ Utilisateur connecté (username): " + username);
        return username;
    }
}
