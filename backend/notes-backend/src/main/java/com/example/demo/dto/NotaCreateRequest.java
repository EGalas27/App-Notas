package com.example.demo.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.Set;

@Getter @Setter
public class NotaCreateRequest {
    private String descripcion;
    private Boolean archivada;
    private Set<Integer> categoriaIds; // <-- clave
}