package main

import "fmt"

type ARL struct {
	Empleado              
	aporteARL    float64
	porcentaje   float64
	nivelRiesgo  string
	nombreARL    string
	activo       bool
}

func NuevaARL(nombre string, identificacion int, genero string, edad int, rol string, salario float64,
	porcentaje float64, nivelRiesgo string, nombreARL string, activo bool) *ARL {

	
	emp := NuevoEmpleado(nombre, identificacion, genero, edad, rol, salario, "Empleado", 3, "Seguridad", "Fijo")

	arl := &ARL{
		Empleado:    *emp,
		porcentaje:  porcentaje,
		nivelRiesgo: nivelRiesgo,
		nombreARL:   nombreARL,
		activo:      activo,
	}
	arl.aporteARL = arl.calcularAporte(salario)
	return arl
}

func (a *ARL) calcularAporte(salario float64) float64 {
	return salario * a.porcentaje
}

func (a *ARL) MostrarInformacion() {
	fmt.Printf("Empleado %s está afiliado a la ARL %s, nivel de riesgo %s.\n",
		a.Nombre, a.nombreARL, a.nivelRiesgo)
}

func (a *ARL) ObtenerAporteARL() float64 {
	return a.aporteARL
}

func (a *ARL) mostrarNivelRiesgo() {
	fmt.Println("Nivel de riesgo asignado:", a.nivelRiesgo)
}

func (a *ARL) MostrarResumenARL() {
	fmt.Printf("Empleado: %s\nARL: %s\nNivel de Riesgo: %s\nAporte: %.2f\n",
		a.Nombre, a.nombreARL, a.nivelRiesgo, a.aporteARL)
}
