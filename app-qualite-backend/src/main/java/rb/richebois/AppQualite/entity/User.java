package rb.richebois.AppQualite.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import javax.persistence.*;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.List;
import javax.validation.constraints.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(
		name = "Utilisateur",
		uniqueConstraints = {
				@UniqueConstraint(name = "UK_utilisateur_nom_prenom", columnNames = {"nom", "prenom"}),
				@UniqueConstraint(name = "UK_utilisateur_username",    columnNames = {"username"}),
				@UniqueConstraint(name = "UK_utilisateur_email",       columnNames = {"email"}),
				@UniqueConstraint(name = "UK_utilisateur_matricule",   columnNames = {"matricule"})
		}
)
public class User extends Auditable{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@NotBlank
	@Size(max = 20)
	private String username;
	@NotBlank
	@Size(max = 50)
	@Email
	private String email;
	@NotBlank
	@Size(max = 120)
	private String password;
	@NotBlank
	@Size(max = 20)
	private String nom;
	@NotBlank
	@Size(max = 20)
	private String prenom;
	@NotBlank
	@Size(max = 10)
	private String session;

	@Size(max = 10)
	private String matricule;

	private String resetToken;
	private LocalDateTime dateToken;

	@ManyToMany()
	@JoinTable(	name = "user_roles", 
				joinColumns = @JoinColumn(name = "user_id"), 
				inverseJoinColumns = @JoinColumn(name = "role_id"))
	private List<Role> roles ;
	@ManyToOne()
	@JoinColumn(name = "id_service")
	private Service service ;


}
