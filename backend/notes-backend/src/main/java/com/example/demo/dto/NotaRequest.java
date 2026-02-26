package com.example.demo.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotaRequest {
    private String descripcion;
    private Integer categoriaId;
    private Boolean activa;
}