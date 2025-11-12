


class Health extends Empleado {
 
  #aporteSalud;
  #porcentaje;
  #activo;
  #afiliadoDesde;
  #nivelRiesgo;

  
  _entidad;
  _codigoEPS;
  _telefonoEPS;
  _direccionEPS;
  _representanteEPS;


  tipoPlan;
  tieneBeneficiarios;
  region;
  pais;
  estadoAfiliacion;


  constructor(nombre,identificacion,genero,edad,rol,salario,porcentaje,entidad,codigoEPS,activo) {
    super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Oficina", "Indefinido");
   
    this.#porcentaje = porcentaje;
    this.#activo = activo;
    this.#afiliadoDesde = new Date();
    this.#nivelRiesgo = 1;
    this.#aporteSalud = this.#calcularAporte(salario);

  
    this._entidad = entidad;
    this._codigoEPS = codigoEPS;
    this._telefonoEPS = "3100000000";
    this._direccionEPS = "Calle 10 #5-20";
    this._representanteEPS = "Administrador EPS";

   
    this.tipoPlan = "Contributivo";
    this.tieneBeneficiarios = true;
    this.region = "Sur";
    this.pais = "Colombia";
    this.estadoAfiliacion = "Activa";
  }

 
  get aporteSalud() { return this.#aporteSalud; }
  set aporteSalud(valor) { this.#aporteSalud = valor; }

  get porcentaje() { return this.#porcentaje; }
  set porcentaje(valor) { this.#porcentaje = valor; }

  get activo() { return this.#activo; }
  set activo(valor) { this.#activo = valor; }

  #calcularAporte(salario) {
    return salario * this.#porcentaje;
  }

 
  obtenerAporteActual() {
    return this.#aporteSalud;
  }

  calcularAporteNuevo(salarioNuevo) {
    return salarioNuevo * this.#porcentaje;
  }

  
  obtenerEntidad() {
    return this._entidad;
  }

  
  verificarAfiliacion(codigo) {
    return this._codigoEPS === codigo;
  }

 
  mostrarInformacion() {
    console.log(
      `Empleado ${this.nombre} está afiliado a ${this._entidad} con un aporte del ${this.#porcentaje * 100}%`
    );
  }

  
  mostrarEntidad() {
    console.log(`Entidad de salud: ${this._entidad}`);
  }

  
  mostrarEstadoAfiliacion() {
    console.log(
      this.#activo
        ? `${this.nombre} tiene la afiliación activa `
        : `${this.nombre} tiene la afiliación inactiva `
    );
  }

  
  actualizarPorcentaje(nuevoPorcentaje) {
    this.#porcentaje = nuevoPorcentaje;
    console.log(`Nuevo porcentaje de salud: ${this.#porcentaje * 100}%`);
  }

  
  actualizarAporte() {
    this.#aporteSalud = this.#calcularAporte(this.salario);
    console.log(`El nuevo aporte de salud de ${this.nombre} es: ${this.#aporteSalud}`);
  }

 
  calcularRiesgo() {
    console.log("Método abstracto simulado: cada subclase de Health debe redefinir cómo calcula el riesgo.");
  }

  
  aumentarRiesgo(nuevoNivel) {
    this.#nivelRiesgo = nuevoNivel;
    return `Nivel de riesgo actualizado a ${this.#nivelRiesgo}`;
  }

  mostrarNivelRiesgo() {
    return `El nivel de riesgo actual es ${this.#nivelRiesgo}`;
  }

  
  imprimirDatosEPS() {
    console.log(`EPS: ${this._entidad}, Código: ${this._codigoEPS}, Tel: ${this._telefonoEPS}`);
  }

  
  cambiarEstadoAfiliacion(nuevoEstado) {
    this.estadoAfiliacion = nuevoEstado;
    console.log(`Estado de afiliación actualizado a ${this.estadoAfiliacion}`);
  }
}

export { Health };
