package rb.richebois.AppQualite.config;

import lombok.AllArgsConstructor;
import org.springframework.data.domain.AuditorAware;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.Optional;
public class SecurityAuditorAware implements AuditorAware<String> {
    private final GlobalVariableConfig globalVariableConfig;

    public SecurityAuditorAware(GlobalVariableConfig globalVariableConfig) {
        this.globalVariableConfig = globalVariableConfig;
    }

    @Override
    public Optional<String> getCurrentAuditor() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated() || authentication.getPrincipal().equals("anonymousUser")) {
            return Optional.of("SYSTEM"); // ou Optional.empty() si tu préfères laisser vide
        }

        return Optional.of(authentication.getName()); // récupère le username de l'utilisateur connecté
    }
}
