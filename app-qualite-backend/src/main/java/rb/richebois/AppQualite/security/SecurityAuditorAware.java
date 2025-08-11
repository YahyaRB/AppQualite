package rb.richebois.AppQualite.security;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.AuditorAware;
import rb.richebois.AppQualite.config.GlobalVariableConfig;
import rb.richebois.AppQualite.entity.User;

import java.util.Optional;

@RequiredArgsConstructor
public class SecurityAuditorAware implements AuditorAware<String> {

    private final GlobalVariableConfig cfg;

    @Override
    public Optional<String> getCurrentAuditor() {

        /* 1) On cherche l’utilisateur connecté                     */
        /* 2) S’il est absent, on choisit la valeur « SYSTEM »       */
        String username = Optional.ofNullable(cfg.getUserConnected())
                .map(User::getUsername)
                .orElse("SYSTEM");

        return Optional.of(username);  // retourne toujours un Optional<String> non vide
    }
}
