package rb.richebois.AppQualite.service;



import org.springframework.data.domain.Pageable;
import org.springframework.mail.SimpleMailMessage;
import rb.richebois.AppQualite.entity.Role;
import rb.richebois.AppQualite.entity.User;
import rb.richebois.AppQualite.payload.request.SignupRequest;


import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Optional;

public interface UserService {

    public User saveUser(SignupRequest signUpRequest);
    public User updateUser(User user,long id);
    public List<User> getAllUsers();
    public User finduserById(Long id);
    public Boolean deleteUser(Long id);
    public Optional<User> findbyusername(String username);
    public List<User> finuserbyrole(Pageable pageable, List<Role> roles);
    public void sessionUser(long id);
    public Optional<User> getUserById(Long id);
    public boolean findUsernameExiste(String username);
    public boolean findEmailExiste(String email);
    public void updatePassword(long id,String newPassword);
    public boolean isValidPassword(long id,String password);
    public boolean isActif(String username);
    public String roleUserConnected(User user);
    public Optional<User> findUserByEmail(String email);
    void sendEmail(SimpleMailMessage message);
    Optional<User> findUserResetPwdByUsername(String username);
    Optional <User> findUserByResetToken(String resetToken);
    // Création
    public boolean existsNomPrenom(String nom, String prenom) ;
    public boolean existsUsername(String username);
    public boolean existsEmail(String email);
    public boolean existsByMatricule(String matricule);

    // Modification
    public boolean existsNomPrenomExcl(Long id, String nom, String prenom);
    public boolean existsUsernameExcl(Long id, String username);
    public boolean existsEmailExcl(Long id, String email);
    public boolean existsByMatriculeAndIdNot(String matricule, Long id);
    public String getUsernameConnecte();



}
