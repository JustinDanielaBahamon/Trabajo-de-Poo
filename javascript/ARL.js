
class ARL extends Empleado {
  
  #aporteARL;
  #porcentaje;
  nivelRiesgo;
  nombreARL;
  #activo;


  constructor( nombre,identificacion,genero,edad,rol,salario,porcentaje,nivelRiesgo,nombreARL,activo
  ) {
    super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 3, "Seguridad", "Fijo");
    this.#porcentaje = porcentaje;
    this.nivelRiesgo = nivelRiesgo;
    this.nombreARL = nombreARL;
    this.#activo = activo;
    this.#aporteARL = this.#calcularAporte(salario);
  }

  
  get aporteARL() {
    return this.#aporteARL;
  }

  set aporteARL(valor) {
    this.#aporteARL = valor;
  }

  get porcentaje() {
    return this.#porcentaje;
  }

  set porcentaje(valor) {
    this.#porcentaje = valor;
  }

  get nivelDeRiesgo() {
    return this.nivelRiesgo;
  }

  set nivelDeRiesgo(valor) {
    this.nivelRiesgo = valor;
  }

  get nombreDeARL() {
    return this.nombreARL;
  }

  set nombreDeARL(valor) {
    this.nombreARL = valor;
  }

  get activo() {
    return this.#activo;
  }

  set activo(valor) {
    this.#activo = valor;
  }

 
  #calcularAporte(salario) {
    return salario * this.#porcentaje;
  }

  
  mostrarInformacion() {
    console.log(
      `Empleado ${this.nombre} está afiliado a la ARL ${this.nombreARL}, nivel de riesgo ${this.nivelRiesgo}.`
    );
  }

  
  obtenerAporteARL() {
    return this.#aporteARL;
  }

  
  mostrarNivelRiesgo() {
    console.log(`Nivel de riesgo asignado: ${this.nivelRiesgo}`);
  }

  mostrarResumenARL() {
    console.log(`Empleado: ${this.nombre}`);
    console.log(`ARL: ${this.nombreARL}`);
    console.log(`Nivel de Riesgo: ${this.nivelRiesgo}`);
    console.log(`Aporte: ${this.#aporteARL}`);
  }
}
