package com.example.demo.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.dto.NotaCreateRequest;
import com.example.demo.dto.NotaUpdateRequest;
import com.example.demo.entity.Categoria;
import com.example.demo.entity.Nota;
import com.example.demo.repository.CategoriaRepository;
import com.example.demo.repository.NotaRepository;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class NotaService {

    private final NotaRepository notaRepository;
    private final CategoriaRepository categoriaRepository;

    public List<Nota> listar(Boolean archivada, Integer categoriaId) {
        if (categoriaId == null) return notaRepository.findByArchivada(archivada);
        return notaRepository.findByArchivadaAndCategoriaId(archivada, categoriaId);
    }

    public Nota obtener(Integer id) {
        return notaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Nota no encontrada: " + id));
    }

    @Transactional
    public Nota crear(NotaCreateRequest req) {
        Nota n = new Nota();
        n.setDescripcion(req.getDescripcion());
        n.setArchivada(req.getArchivada() != null ? req.getArchivada() : false);
        n.setCategorias(resolveCategorias(req.getCategoriaIds()));
        return notaRepository.save(n);
    }

    @Transactional
    public Nota actualizar(Integer id, NotaUpdateRequest req) {
        Nota n = obtener(id);
        n.setDescripcion(req.getDescripcion());
        n.setCategorias(resolveCategorias(req.getCategoriaIds()));
        return notaRepository.save(n);
    }

    @Transactional
    public void eliminar(Integer id) {
        notaRepository.deleteById(id);
    }

    @Transactional
    public Nota archivar(Integer id) {
        Nota n = obtener(id);
        n.setArchivada(true);
        return notaRepository.save(n);
    }

    @Transactional
    public Nota desarchivar(Integer id) {
        Nota n = obtener(id);
        n.setArchivada(false);
        return notaRepository.save(n);
    }

    private Set<Categoria> resolveCategorias(Set<Integer> categoriaIds) {
        Set<Categoria> cats = new HashSet<>();
        if (categoriaIds == null) return cats;

        for (Integer cid : categoriaIds) {
            Categoria c = categoriaRepository.findById(cid)
                    .orElseThrow(() -> new RuntimeException("Categoria no existe: " + cid));
            cats.add(c);
        }
        return cats;
    }
}