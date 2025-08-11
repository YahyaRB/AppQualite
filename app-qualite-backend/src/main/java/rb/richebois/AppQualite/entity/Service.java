package rb.richebois.AppQualite.entity;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import javax.persistence.*;
import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.util.List;

@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(	name = "services",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "libelle")
        })
public class Service extends Auditable{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank
    @Size(max = 50)
    private String libelle;
    @OneToMany(mappedBy = "service")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private List<ImprovementJournal> journals;
    // 2️⃣ constructeur "depuis l’ID"
    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public Service(Long id) {
        this.id = id;
    }
}
