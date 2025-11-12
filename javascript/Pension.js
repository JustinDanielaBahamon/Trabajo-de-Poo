

class Pension extends Empleado {
 
  #aportePension;
  #porcentaje;
  #voluntaria;
  #activo;
  #tipoFondo;

  _fondoPension;
  _codigoFondo;
  _telefonoFondo;
  _direccionFondo;
  _representanteFondo;

 
  tipoPlan;
  region;
  pais;
  estadoAfiliacion;
  fechaAfiliacion;

  
  constructor(nombre,identificacion,genero,edad,rol,salario,porcentaje,fondoPension,codigoFondo,voluntaria) {
    super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Administración", "Indefinido");

    
    this.#porcentaje = porcentaje;
    this.#voluntaria = voluntaria;
    this.#activo = true;
    this.#tipoFondo = "Obligatorio";
    this.#aportePension = this.#calcularAporte(salario);

  
    this._fondoPension = fondoPension;
    this._codigoFondo = codigoFondo;
    this._telefonoFondo = "3121234567";
    this._direccionFondo = "Cra 10 #5-22";
    this._representanteFondo = "Administrador Fondo";

    
    this.tipoPlan = "Ahorro Individual";
    this.region = "Centro";
    this.pais = "Colombia";
    this.estadoAfiliacion = "Activa";
    this.fechaAfiliacion = new Date().toLocaleDateString();
  }

  
  get aportePension() { return this.#aportePension; }
  set aportePension(valor) { this.#aportePension = valor; }

  get porcentaje() { return this.#porcentaje; }
  set porcentaje(valor) { this.#porcentaje = valor; }

  get voluntaria() { return this.#voluntaria; }
  set voluntaria(valor) { this.#voluntaria = valor; }

 

  
  #calcularAporte(salario) {
    return salario * this.#porcentaje;
  }

  
  obtenerAporteActual() {
    return this.#aportePension;
  }

  
  calcularAporteNuevo(nuevoSalario) {
    return nuevoSalario * this.#porcentaje;
  }

  
  obtenerFondo() {
    return this._fondoPension;
  }

  verificarCodigo(codigo) {
    return this._codigoFondo === codigo;
  }

  
  mostrarInformacion() {
    console.log(
      `Empleado ${this.nombre} aporta al fondo ${this._fondoPension} con un porcentaje del ${this.#porcentaje * 100}%`
    );
  }


  mostrarFondo() {
    console.log(`Fondo de pensión asignado: ${this._fondoPension}`);
  }

 
  actualizarPorcentaje(nuevoPorcentaje) {
    this.#porcentaje = nuevoPorcentaje;
    console.log(`Nuevo porcentaje de pensión: ${this.#porcentaje * 100}%`);
  }


  mostrarResumenPension() {
    console.log(`Empleado: ${this.nombre}`);
    console.log(`Fondo: ${this._fondoPension}`);
    console.log(`Aporte actual: ${this.#aportePension}`);
    console.log(`Voluntaria: ${this.#voluntaria ? "Sí" : "No"}`);
  }

 
  cambiarEstadoAfiliacion(estado) {
    this.estadoAfiliacion = estado;
    console.log(`Estado de afiliación actualizado a ${this.estadoAfiliacion}`);
  }

 
  calcularBeneficio() {
    console.log("Método abstracto simulado: las subclases deben redefinir cómo se calcula el beneficio.");
  }


  obtenerTipoFondo() {
    return this.#tipoFondo;
  }

 
  modificarTipoFondo(nuevoTipo) {
    this.#tipoFondo = nuevoTipo;
    return `Tipo de fondo cambiado a ${this.#tipoFondo}`;
  }

  imprimirDatosFondo() {
    console.log(`Fondo: ${this._fondoPension}, Código: ${this._codigoFondo}, Tel: ${this._telefonoFondo}`);
  }


  notificarCambio() {
    console.log(` Notificación enviada a ${this.nombre} sobre su pensión.`);
  }
}

export { Pension };
