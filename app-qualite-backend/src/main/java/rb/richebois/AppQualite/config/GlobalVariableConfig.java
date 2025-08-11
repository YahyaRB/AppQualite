package rb.richebois.AppQualite.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import rb.richebois.AppQualite.entity.User;

/**
 * Variables de contexte partagées durant toute la requête.
 * Le bean est créé grâce à @EnableConfigurationProperties.
 */
@ConfigurationProperties(prefix = "app.path")
@Data                       // génère getUserConnected() et setUserConnected(...)
public class GlobalVariableConfig {

    /** Stocke l’utilisateur Spring Security authentifié. */
    private User userConnected;
}
