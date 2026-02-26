package com.example.demo.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.entity.Nota;

public interface NotaRepository extends JpaRepository<Nota, Integer> {

    List<Nota> findByArchivada(Boolean archivada);

    @Query("""
        select distinct n
        from Nota n join n.categorias c
        where n.archivada = :archivada and c.id = :categoriaId
    """)
    List<Nota> findByArchivadaAndCategoriaId(@Param("archivada") Boolean archivada,
                                            @Param("categoriaId") Integer categoriaId);
}