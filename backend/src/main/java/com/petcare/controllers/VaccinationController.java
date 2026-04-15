package com.petcare.controllers;

import com.petcare.models.Vaccination;
import com.petcare.repositories.PetRepository;
import com.petcare.repositories.VaccinationRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vaccinations")
public class VaccinationController {

    private final VaccinationRepository vaccinationRepository;
    private final PetRepository petRepository;

    public VaccinationController(VaccinationRepository vaccinationRepository, PetRepository petRepository) {
        this.vaccinationRepository = vaccinationRepository;
        this.petRepository = petRepository;
    }

    @GetMapping("/pet/{petId}")
    public List<Vaccination> getVaccinationsByPetId(@PathVariable Long petId) {
        return vaccinationRepository.findByPetId(petId);
    }

    @PostMapping("/pet/{petId}")
    public ResponseEntity<Vaccination> createVaccination(@PathVariable Long petId, @RequestBody Vaccination vaccination) {
        return petRepository.findById(petId).map(pet -> {
            vaccination.setPet(pet);
            return ResponseEntity.ok(vaccinationRepository.save(vaccination));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteVaccination(@PathVariable Long id) {
        return vaccinationRepository.findById(id).map(vac -> {
            vaccinationRepository.delete(vac);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
