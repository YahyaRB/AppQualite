package rb.richebois.AppQualite.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import rb.richebois.AppQualite.entity.Role;
import rb.richebois.AppQualite.entity.User;


import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
  Optional<User> findByUsername(String username);
  Boolean existsByUsername(String username);
  Boolean existsByNomAndPrenom(String nom, String prenom);
  boolean existsByMatricule(String matricule);
  Boolean existsByEmail(String email);
  boolean existsByMatriculeAndIdNot(String matricule, Long id);
  List<User> findAllByRolesIn(List<Role> roles);
  Optional<User> findByEmail(String email);
  Optional<User> findByResetToken(String resetToken);

  @Query("SELECT CASE WHEN COUNT(u)>0 THEN true ELSE false END "
          + "FROM User u "
          + "WHERE u.nom = :nom AND u.prenom = :prenom AND u.id <> :excludeId")
  boolean existsByNomAndPrenomAndIdNot(
          @Param("nom") String nom,
          @Param("prenom") String prenom,
          @Param("excludeId") Long excludeId
  );

  // email

  @Query("SELECT CASE WHEN COUNT(u)>0 THEN true ELSE false END "
          + "FROM User u "
          + "WHERE u.email = :email AND u.id <> :excludeId")
  boolean existsByEmailAndIdNot(
          @Param("email") String email,
          @Param("excludeId") Long excludeId
  );
  @Query("SELECT CASE WHEN COUNT(u)>0 THEN true ELSE false END "
          + "FROM User u "
          + "WHERE u.username = :username AND u.id <> :excludeId")
  boolean existsByUsernameAndIdNot(
          @Param("username") String username,
          @Param("excludeId") Long excludeId
  );
}

