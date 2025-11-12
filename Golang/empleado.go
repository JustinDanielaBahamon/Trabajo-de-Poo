package main

import "fmt"

type Empleado struct {
	Persona          
	salario          float64
	cargo            string
	aniosExperiencia int
	areaTrabajo      string
	tipoContrato     string
}

func NuevoEmpleado(nombre string, identificacion int, genero string, edad int, rol string,
	salario float64, cargo string, aniosExperiencia int, areaTrabajo string, tipoContrato string) *Empleado {

	return &Empleado{
		Persona:          *NuevaPersona(nombre, identificacion, genero, edad, rol),
		salario:          salario,
		cargo:            cargo,
		aniosExperiencia: aniosExperiencia,
		areaTrabajo:      areaTrabajo,
		tipoContrato:     tipoContrato,
	}
}

func (e *Empleado) MostrarInformacion() {
	fmt.Printf("Empleado: %s, Cargo: %s, Área: %s, Contrato: %s\n",
		e.Nombre, e.cargo, e.areaTrabajo, e.tipoContrato)
}

func (e *Empleado) CalcularAumento(porcentaje float64) {
	e.salario += e.salario * (porcentaje / 100)
	fmt.Printf("Nuevo salario con aumento del %.2f%%: %.2f\n", porcentaje, e.salario)
}

func (e *Empleado) mostrarArea() {
	fmt.Println("Área de trabajo:", e.areaTrabajo)
}

func (e *Empleado) MostrarSalarioActual() {
	fmt.Printf("El salario actual de %s es: %.2f\n", e.Nombre, e.salario)
}

func (e *Empleado) ActualizarCargo(nuevoCargo string) {
	e.cargo = nuevoCargo
	fmt.Printf("El nuevo cargo de %s es: %s\n", e.Nombre, e.cargo)
}

func (e *Empleado) calcularBonificacion() float64 {
	return e.salario * 0.10
}

func (e *Empleado) ObtenerSalarioTotal() float64 {
	return e.salario + e.calcularBonificacion()
}

func (e *Empleado) TieneAltaExperiencia() bool {
	return e.aniosExperiencia >= 5
}

func (e *Empleado) DescribirEmpleado() string {
	return fmt.Sprintf("%s trabaja como %s en el área de %s con contrato %s.",
		e.Nombre, e.cargo, e.areaTrabajo, e.tipoContrato)
}

func (e *Empleado) CalcularSalarioMensual() float64 {
	return e.salario / 12
}


