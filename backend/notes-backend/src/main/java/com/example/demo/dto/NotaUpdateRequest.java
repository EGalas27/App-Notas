package com.example.demo.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.Set;

@Getter @Setter
public class NotaUpdateRequest {
    private String descripcion;
    private Set<Integer> categoriaIds;
}
