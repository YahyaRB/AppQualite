package rb.richebois.AppQualite.controller;

import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import rb.richebois.AppQualite.Dtos.MoyenneAnnuelleDTO;
import rb.richebois.AppQualite.Dtos.ServiceMoyenneMoisDTO;
import rb.richebois.AppQualite.service.StatistiqueService;

import java.util.ArrayList;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@AllArgsConstructor
@RestController
@RequestMapping("/api/stat")
public class StatistiqueController {

    private StatistiqueService statistiqueService;

    @GetMapping("/moyennes-par-mois")
    public ResponseEntity<List<ServiceMoyenneMoisDTO>> getMoyennesMensuelles() {
        return ResponseEntity.ok(statistiqueService.getMoyennesMensuellesParService());
    }
    @GetMapping("/moyennes-annuelles")
    public List<MoyenneAnnuelleDTO> getMoyennesAnnueles() {
        return statistiqueService.getMoyennesAnnueles();
    }
    @GetMapping("/moyenne-globale")
    public ResponseEntity<Double> getMoyenneGlobale() {
        return ResponseEntity.ok(statistiqueService.getMoyenneGlobale());
    }
    @GetMapping("/countAll")
    public List<Long> countAllDetailIndicateur(@RequestParam int currentYear) {
        List<Long> tabCount=new ArrayList<Long>();
        tabCount.add(statistiqueService.countAllDetailIndicateur(currentYear));
        tabCount.add(statistiqueService.countAllIndicateurs());
        tabCount.add(statistiqueService.countAllServices());
        return tabCount;
    }

}
