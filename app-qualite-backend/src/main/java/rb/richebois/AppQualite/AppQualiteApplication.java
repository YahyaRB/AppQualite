package rb.richebois.AppQualite;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;
import org.springframework.context.annotation.Bean;
import org.springframework.data.domain.AuditorAware;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import rb.richebois.AppQualite.config.GlobalVariableConfig;
import rb.richebois.AppQualite.entity.ImprovementJournal;
import rb.richebois.AppQualite.entity.Role;
import rb.richebois.AppQualite.entity.Service;
import rb.richebois.AppQualite.entity.User;
import rb.richebois.AppQualite.enums.NonConformitySource;
import rb.richebois.AppQualite.repository.RoleRepository;
import rb.richebois.AppQualite.repository.ServiceRepository;
import rb.richebois.AppQualite.repository.UserRepository;
import rb.richebois.AppQualite.security.SecurityAuditorAware;
import rb.richebois.AppQualite.service.ImprovementJournalService;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;          // <-- import ajouté
import java.util.List;

@RequiredArgsConstructor
@EnableJpaAuditing
@EnableConfigurationProperties(GlobalVariableConfig.class)
@SpringBootApplication
public class AppQualiteApplication extends SpringBootServletInitializer implements CommandLineRunner {
	@Override
	protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {
		return builder.sources(AppQualiteApplication.class);
	}
	/*private final UserRepository userRepository;
	private final RoleRepository roleRepository;
	private final ServiceRepository serviceRepository;
	private final PasswordEncoder encoder;
	private final GlobalVariableConfig globalVariableConfig;*/

	public static void main(String[] args) {
		SpringApplication.run(AppQualiteApplication.class, args);
	}

/*
	@Bean
	public AuditorAware<String> auditorAware(GlobalVariableConfig cfg) {
		return new SecurityAuditorAware(cfg);
	}
*/

	@Override
	public void run(String... args) {
/*
		*//* ----------- Création des rôles ----------- *//*
		if (!roleRepository.findByName("Admin").isPresent()) {   // <-- !isPresent()
			List<Role> roles = Arrays.asList(                     // <-- Arrays.asList
					new Role(null, "Admin"),
					new Role(null, "Qualite"),
					new Role(null, "Consulteur"),
					new Role(null, "Direction"),
					new Role(null, "Utilisateur")
			);
			roleRepository.saveAll(roles);
		}

		*//* ----------- Création des services ----------- *//*
		if (!serviceRepository.existsByLibelle("Informatique")) {
			List<Service> services = Arrays.asList(              // <-- Arrays.asList
					new Service(null, "Informatique"),
					new Service(null, "Qualite")
			);
			serviceRepository.saveAll(services);
		}

		*//* ----------- Création de l’utilisateur admin ----------- *//*
		if (!userRepository.existsByUsername("a.yahya")) {
			Role roleAdmin = roleRepository.findByName("Admin").get();
			User u = new User();
			u.setUsername("a.yahya");
			u.setPassword(encoder.encode("vonberuf"));
			u.setNom("ahroum");
			u.setPrenom("yahya");
			u.setEmail("a.yahya@richebois.ma");
			u.setSession("Actif");
			u.setMatricule("44896");
			u.setRoles(new ArrayList<>(Arrays.asList(roleAdmin)));
			userRepository.save(u);
		}*/
	}
//	@Bean
//	@Transactional
//	public CommandLineRunner testDataRunner(
//			ImprovementJournalService journalService,
//			ServiceRepository serviceRepository) {
//		return args -> {
//			String libelleService = "Informatique";
//
//			// Créer ou récupérer le service
//			Service service = serviceRepository.findByLibelleIgnoreCase(libelleService)
//					.orElseGet(() -> {
//						Service newService = new Service();
//						newService.setLibelle(libelleService);
//						return serviceRepository.save(newService);
//					});
//
//			// Créer un journal d'amélioration
//			ImprovementJournal newJournal = new ImprovementJournal();
//			newJournal.setYear(2025);
//			newJournal.setSource(NonConformitySource.AQI);
//			newJournal.setDetectionDate(LocalDate.of(2025, 7, 17));
//			newJournal.setDescription("Journal test via CommandLineRunner @Bean");
//			newJournal.setCause("Cause test");
//			newJournal.setActions("Actions correctives test");
//			newJournal.setResponsible("Responsable test");
//			newJournal.setPlannedDate("À partir de 08/2025");
//			newJournal.setStartDate("Début 08/2025");
//			newJournal.setEndDate("Fin 09/2025");
//			newJournal.setEffective("Oui");
//			newJournal.setTriggeredAction("Aucune");
//			newJournal.setRiskChange("Aucun");
//			newJournal.setService(service);
//			// Sauvegarder via le service (actionNumber auto)
//			ImprovementJournal savedJournal = journalService.createJournal(libelleService, newJournal);
//
//			System.out.println("Journal ajouté avec ID : " + savedJournal.getId() +
//					" et numéro d'action : " + savedJournal.getActionNumber());
//		};
//	}
}
