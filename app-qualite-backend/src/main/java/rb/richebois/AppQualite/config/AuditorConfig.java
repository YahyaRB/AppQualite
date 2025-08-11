package rb.richebois.AppQualite.config;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.AuditorAware;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import rb.richebois.AppQualite.security.SecurityAuditorAware;

@Configuration
public class AuditorConfig {

    private final GlobalVariableConfig globalVariableConfig;

    public AuditorConfig(GlobalVariableConfig globalVariableConfig) {
        this.globalVariableConfig = globalVariableConfig;
    }

    @Bean(name = "auditorAware")
    public AuditorAware<String> auditorAware() {
        return new SecurityAuditorAware(globalVariableConfig);
    }
}
