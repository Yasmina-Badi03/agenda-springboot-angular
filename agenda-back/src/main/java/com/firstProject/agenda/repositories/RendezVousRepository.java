
package com.firstProject.agenda.repositories;

import com.firstProject.agenda.models.RendezVous;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RendezVousRepository extends JpaRepository<RendezVous, Long> {
    List<RendezVous> findAllByOrderByDateHeureAsc();
}