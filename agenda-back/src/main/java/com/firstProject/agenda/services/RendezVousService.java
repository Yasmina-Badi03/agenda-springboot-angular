package com.firstProject.agenda.services;

import com.firstProject.agenda.models.RendezVous;
import com.firstProject.agenda.repositories.RendezVousRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RendezVousService {
    private final RendezVousRepository repository;

    public RendezVousService(RendezVousRepository repository) {
        this.repository = repository;
    }

    public RendezVous save(RendezVous rdv) {
        return repository.save(rdv);
    }

    public List<RendezVous> findAll() {
        return repository.findAllByOrderByDateHeureAsc();
    }

    public Optional<RendezVous> findById(Long id) {
        return repository.findById(id);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}