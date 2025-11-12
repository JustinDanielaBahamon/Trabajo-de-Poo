package main

import "fmt"


type Health struct {
	Empleado            
	aporteSalud  float64  
	porcentaje   float64
	entidad      string  
	CodigoEPS    string  
	activo       bool
}

func NuevaHealth(nombre string, identificacion int, genero string, edad int, rol string, salario float64,
	porcentaje float64, entidad string, codigoEPS string, activo bool) *Health {

	emp := NuevoEmpleado(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Oficina", "Indefinido")

	h := &Health{
		Empleado:   *emp,
		porcentaje: porcentaje,
		entidad:    entidad,
		CodigoEPS:  codigoEPS,
		activo:     activo,
	}
	h.aporteSalud = h.calcularAporte(salario)
	return h
}

func (h *Health) calcularAporte(salario float64) float64 {
	return salario * h.porcentaje
}

func (h *Health) MostrarInformacion() {
	fmt.Printf("Empleado %s está afiliado a %s con un aporte del %.2f%%\n",
		h.Nombre, h.entidad, h.porcentaje*100)
}

func (h *Health) ObtenerAporteActual() float64 {
	return h.aporteSalud
}

func (h *Health) mostrarEntidad() {
	fmt.Println("Entidad de salud:", h.entidad)
}

func (h *Health) ActualizarAporte() {
	h.aporteSalud = h.calcularAporte(h.Salario)
	fmt.Printf("El nuevo aporte de salud de %s es: %.2f\n", h.Nombre, h.aporteSalud)
}
