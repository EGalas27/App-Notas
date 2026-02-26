package com.example.demo.controller;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.NotaCreateRequest;
import com.example.demo.dto.NotaUpdateRequest;
import com.example.demo.entity.Categoria;
import com.example.demo.entity.Nota;
import com.example.demo.repository.CategoriaRepository;
import com.example.demo.repository.NotaRepository;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/notas")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174"})
public class NotaController {

    private final NotaRepository notaRepository;
    private final CategoriaRepository categoriaRepository;

    @GetMapping
    public List<Nota> listar(
            @RequestParam Boolean archivada,
            @RequestParam(required = false) Integer categoriaId
    ) {
        if (categoriaId == null) return notaRepository.findByArchivada(archivada);
        return notaRepository.findByArchivadaAndCategoriaId(archivada, categoriaId);
    }

    @PostMapping
    public Nota crear(@RequestBody NotaCreateRequest req) {
        Nota n = new Nota();
        n.setDescripcion(req.getDescripcion());
        n.setArchivada(req.getArchivada() != null ? req.getArchivada() : false);

        Set<Categoria> cats = new HashSet<>();
        if (req.getCategoriaIds() != null) {
            for (Integer id : req.getCategoriaIds()) {
                Categoria c = categoriaRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException("Categoria no existe: " + id));
                cats.add(c);
            }
        }
        n.setCategorias(cats);

        return notaRepository.save(n);
    }

    @PutMapping("/{id}")
    public Nota editar(@PathVariable Integer id, @RequestBody NotaUpdateRequest req) {
        Nota n = notaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Nota no encontrada: " + id));

        n.setDescripcion(req.getDescripcion());

        Set<Categoria> cats = new HashSet<>();
        if (req.getCategoriaIds() != null) {
            for (Integer cid : req.getCategoriaIds()) {
                Categoria c = categoriaRepository.findById(cid)
                        .orElseThrow(() -> new RuntimeException("Categoria no existe: " + cid));
                cats.add(c);
            }
        }
        n.setCategorias(cats);

        return notaRepository.save(n);
    }

    @PatchMapping("/{id}/archivar")
    public Nota archivar(@PathVariable Integer id) {
        Nota n = notaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Nota no encontrada: " + id));
        n.setArchivada(true);
        return notaRepository.save(n);
    }

    @PatchMapping("/{id}/desarchivar")
    public Nota desarchivar(@PathVariable Integer id) {
        Nota n = notaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Nota no encontrada: " + id));
        n.setArchivada(false);
        return notaRepository.save(n);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Integer id) {
        notaRepository.deleteById(id);
    }
}