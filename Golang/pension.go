package main

import "fmt"

type Pension struct {
	Empleado               
	aportePension float64   
	porcentaje    float64
	fondoPension  string   
	CodigoFondo   string    
	voluntaria    bool
}

func NuevaPension(nombre string, identificacion int, genero string, edad int, rol string, salario float64,
	porcentaje float64, fondoPension string, codigoFondo string, voluntaria bool) *Pension {

	emp := NuevoEmpleado(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Administración", "Indefinido")

	p := &Pension{
		Empleado:     *emp,
		porcentaje:   porcentaje,
		fondoPension: fondoPension,
		CodigoFondo:  codigoFondo,
		voluntaria:   voluntaria,
	}
	p.aportePension = p.calcularAporte(salario)
	return p
}


func (p *Pension) calcularAporte(salario float64) float64 {
	return salario * p.porcentaje
}

func (p *Pension) MostrarInformacion() {
	fmt.Printf("Empleado %s aporta al fondo %s con un porcentaje del %.2f%%\n",
		p.Nombre, p.fondoPension, p.porcentaje*100)
}

func (p *Pension) ObtenerAporteActual() float64 {
	return p.aportePension
}

func (p *Pension) mostrarFondo() {
	fmt.Println("Fondo de pensión asignado:", p.fondoPension)
}

func (p *Pension) MostrarResumenPension() {
	fmt.Println("Empleado:", p.Nombre)
	fmt.Println("Fondo:", p.fondoPension)
	fmt.Printf("Aporte: %.2f\n", p.aportePension)
	fmt.Println("Voluntaria:", p.voluntaria)
}

