package com.arep.taller.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.arep.taller.model.Properties;

public interface PropertiesRepo extends JpaRepository<Properties, Long> {
}
