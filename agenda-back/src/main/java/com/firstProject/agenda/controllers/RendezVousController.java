package com.firstProject.agenda.controllers;

import com.firstProject.agenda.models.RendezVous;
import com.firstProject.agenda.services.RendezVousService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/rendezvous")
@CrossOrigin(origins = "*") // Pour autoriser Angular à accéder à l'API
public class RendezVousController {
    private final RendezVousService service;

    public RendezVousController(RendezVousService service) {
        this.service = service;
    }

    @PostMapping
    public RendezVous create(@RequestBody RendezVous rdv) {
        return service.save(rdv);
    }

    @GetMapping
    public List<RendezVous> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Optional<RendezVous> getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PutMapping("/{id}")
    public RendezVous update(@PathVariable Long id, @RequestBody RendezVous rdv) {
        rdv.setId(id);
        return service.save(rdv);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @PatchMapping("/{id}/terminer")
    public RendezVous markAsDone(@PathVariable Long id) {
        RendezVous rdv = service.findById(id).orElseThrow();
        rdv.setStatus("terminé");
        return service.save(rdv);
    }
}