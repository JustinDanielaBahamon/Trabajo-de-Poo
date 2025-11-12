

class Empleado extends Persona {
  
  #salario;
  #cargo;
  #aniosExperiencia;
  areaTrabajo; 
  tipoContrato; 
  _bonoExtra; 

  
  constructor(nombre, identificacion, genero, edad, rol, salario, cargo, aniosExperiencia, areaTrabajo, tipoContrato) {
    super(nombre, identificacion, genero, edad, rol);
    this.#salario = salario;
    this.#cargo = cargo;
    this.#aniosExperiencia = aniosExperiencia;
    this.areaTrabajo = areaTrabajo;
    this.tipoContrato = tipoContrato;
    this._bonoExtra = 200; 
  }

  
  get salario() { return this.#salario; }
  set salario(valor) { this.#salario = valor; }

  get cargo() { return this.#cargo; }
  set cargo(valor) { this.#cargo = valor; }

  get aniosExperiencia() { return this.#aniosExperiencia; }
  set aniosExperiencia(valor) { this.#aniosExperiencia = valor; }

  get areaTrabajoEmpleado() { return this.areaTrabajo; }
  set areaTrabajoEmpleado(valor) { this.areaTrabajo = valor; }

  get tipoContratoEmpleado() { return this.tipoContrato; }
  set tipoContratoEmpleado(valor) { this.tipoContrato = valor; }

  
  mostrarInformacion() {
    console.log(` Empleado: ${this.nombre}, Cargo: ${this.#cargo}, Área: ${this.areaTrabajo}, Contrato: ${this.tipoContrato}`);
  }

  
  calcularAumento(porcentaje) {
    this.#salario += this.#salario * (porcentaje / 100);
    console.log(` Nuevo salario con aumento del ${porcentaje}%: ${this.#salario}`);
  }

  
  mostrarArea() {
    console.log(`Área de trabajo: ${this.areaTrabajo}`);
  }

  
  obtenerExperienciaTexto() {
    return `Experiencia laboral: ${this.#aniosExperiencia} años`;
  }

  
  calcularPagoExtra(horasExtras) {
    return horasExtras * 20000 + this._bonoExtra;
  }

  
  obtenerSalarioTotal() {
    return this.#salario + this.#calcularBonificacion();
  }

  
  calcularSalarioMensual(meses) {
    return this.#salario / meses;
  }

  
  mostrarResumen() {
    console.log(`Empleado ${this.nombre}, contrato: ${this.tipoContrato}, área: ${this.areaTrabajo}`);
  }

  
  actualizarCargo(nuevoCargo) {
    this.#cargo = nuevoCargo;
    console.log(`El nuevo cargo de ${this.nombre} es: ${this.#cargo}`);
  }

  
  tieneAltaExperiencia() {
    return this.#aniosExperiencia >= 5;
  }

  
  #calcularBonificacion() {
    return this.#salario * 0.1;
  }
}

// ✅ Exportar clase
export { Empleado };
