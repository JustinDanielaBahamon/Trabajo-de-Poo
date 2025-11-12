package main

import (
	"fmt"
	"strings"
)

type Persona struct {
	nombre         string
	identificacion int
	genero         string
	edad           int
	rol            string
}

func NuevaPersona(nombre string, identificacion int, genero string, edad int, rol string) *Persona {
	return &Persona{
		nombre:         nombre,
		identificacion: identificacion,
		genero:         genero,
		edad:           edad,
		rol:            rol,
	}
}

func (p *Persona) MostrarInformacion() {
	fmt.Printf("Nombre: %s | ID: %d | Género: %s | Edad: %d | Rol: %s\n",
		p.nombre, p.identificacion, p.genero, p.edad, p.rol)
}

func (p *Persona) ObtenerNombreCompleto() string {
	return fmt.Sprintf("Nombre completo: %s", p.nombre)
}

func (p *Persona) Saludar() {
	fmt.Printf("Hola, soy %s y tengo %d años.\n", p.nombre, p.edad)
}

func (p *Persona) ActualizarEdad(nuevaEdad int) {
	p.edad = nuevaEdad
	fmt.Printf("La edad de %s ha sido actualizada a %d años.\n", p.nombre, p.edad)
}

func (p *Persona) CompararEdad(otraEdad int) bool {
	return p.edad > otraEdad
}

func (p *Persona) mostrarRol() {
	fmt.Println("Rol:", p.rol)
}

func (p *Persona) esMayorDeEdad() bool {
	return p.edad >= 18
}

func (p *Persona) FuncionNombreCompleto() string {
	return strings.ToUpper(p.nombre)
}

func (p *Persona) FuncionMayorDeEdad() bool {
	return p.edad >= 18
}

func (p *Persona) FuncionInicialNombre() rune {
	if len(p.nombre) > 0 {
		return rune(p.nombre[0])
	}
	return '?'
}

func (p *Persona) FuncionAniosParaMeta(edadMeta int) int {
	if edadMeta > p.edad {
		return edadMeta - p.edad
	}
	return 0
}

func (p *Persona) FuncionDescripcion() string {
	return fmt.Sprintf("%s (%d años, género: %s, rol: %s)",
		p.nombre, p.edad, p.genero, p.rol)
}


func main() {
	persona := NuevaPersona("Danny Bahamón", 123456, "Femenino", 25, "Desarrolladora")

	persona.MostrarInformacion()
	persona.Saludar()
	fmt.Println(persona.ObtenerNombreCompleto())

	persona.ActualizarEdad(26)
	fmt.Println("¿Es mayor de edad?", persona.FuncionMayorDeEdad())
	fmt.Println("Inicial del nombre:", string(persona.FuncionInicialNombre()))
	fmt.Println("Años para llegar a 30:", persona.FuncionAniosParaMeta(30))
	fmt.Println("Descripción:", persona.FuncionDescripcion())
}
