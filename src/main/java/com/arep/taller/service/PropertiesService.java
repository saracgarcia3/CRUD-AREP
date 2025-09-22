package com.arep.taller.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.arep.taller.exception.ResourceNotFoundException;
import com.arep.taller.model.Properties;
import com.arep.taller.repository.PropertiesRepo;

@Service
public class PropertiesService {

    private final PropertiesRepo propertiesRepo;

    public PropertiesService(PropertiesRepo propertiesRepo) {
        this.propertiesRepo = propertiesRepo;
    }

    public Properties create(Properties p) {
        return propertiesRepo.save(p);
    }

    public List<Properties> listAll() {
        return propertiesRepo.findAll();
    }

    public Properties getById(Long id) {
        return propertiesRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found with id: " + id));
    }

    public Properties update(Long id, Properties payload) {
        Properties existing = getById(id);
        existing.setAddress(payload.getAddress());
        existing.setPrice(payload.getPrice());
        existing.setSize(payload.getSize());
        existing.setDescription(payload.getDescription());
        return propertiesRepo.save(existing);
    }

    public void remove(Long id) {
        Properties existing = getById(id);
        propertiesRepo.delete(existing);
    }
}
