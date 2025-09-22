package com.arep.taller.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.arep.taller.model.Properties;
import com.arep.taller.service.PropertiesService;

import jakarta.validation.Valid;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/properties")
public class PropertiesController {

    private final PropertiesService propertiesService;

    public PropertiesController(PropertiesService propertiesService) {
        this.propertiesService = propertiesService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Properties create(@Valid @RequestBody Properties body) {
        return propertiesService.create(body);
    }

    @GetMapping
    public List<Properties> list() {
        return propertiesService.listAll();
    }

    @GetMapping("/{id}")
    public Properties get(@PathVariable Long id) {
        return propertiesService.getById(id);
    }

    @PutMapping("/{id}")
    public Properties update(@PathVariable Long id, @Valid @RequestBody Properties body) {
        return propertiesService.update(id, body);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        propertiesService.remove(id);
    }
}
