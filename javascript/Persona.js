

class Persona {
  #nombre;
  #identificacion;
  #genero;
   #edad;
  #documentoPrivado; 

  
  _rol;
  _telefono;
  _direccion;
  _correo;
  _activo;

  
  constructor(nombre, identificacion, genero, edad, rol) {
    if (this.constructor === Persona) {
      throw new Error(" No se puede instanciar directamente la clase abstracta 'Persona'.");
    }

    this.#nombre = nombre;
    this.#identificacion = identificacion;
    this.#genero = genero;
    this.#edad = edad;
    this._rol = rol;
    this._telefono = "No registrado";
    this._direccion = "Desconocida";
    this._correo = "No disponible";
    this._activo = true;
    this.#documentoPrivado = `DOC-${identificacion}`;
  }

 
  get nombre() { return this.#nombre; }
  set nombre(valor) { this.#nombre = valor; }

  get identificacion() { return this.#identificacion; }
  set identificacion(valor) { this.#identificacion = valor; }

  get genero() { return this.#genero; }
  set genero(valor) { this.#genero = valor; }

  get edad() { return this.#edad; }
  set edad(valor) { this.#edad = valor; }

  get rol() { return this._rol; }
  set rol(valor) { this._rol = valor; }

 
  mostrarInformacion() {
    throw new Error(" El método 'mostrarInformacion()' debe ser implementado por las subclases.");
  }

  
  obtenerNombreCompleto() {
    return `Nombre completo: ${this.#nombre}`;
  }

  
  saludar() {
    console.log(` Hola, soy ${this.#nombre} y tengo ${this.#edad} años.`);
  }

  
  actualizarEdad(nuevaEdad) {
    this.#edad = nuevaEdad;
    console.log(`La edad de ${this.#nombre} fue actualizada a ${this.#edad} años.`);
  }

  
  compararEdad(otraEdad) {
    return this.#edad > otraEdad;
  }

 
  
  funcion_NombreCompleto() { return this.#nombre.toUpperCase(); }
  funcion_MayorDeEdad() { return this.#edad >= 18; }
  funcion_InicialNombre() { return this.#nombre.charAt(0); }
  funcion_AniosParaMeta(edadMeta) { return edadMeta - this.#edad; }
  funcion_Descripcion() { return `${this.#nombre} (${this.#edad} años, ${this.#genero}, ${this._rol})`; }

  
  funcion_MostrarSaludo() { console.log(`¡Hola ${this.#nombre}! Bienvenida a la empresa.`); }
  funcion_MostrarRol() { console.log(`Rol asignado: ${this._rol}`); }
  funcion_MostrarDireccion() { console.log(` Dirección actual: ${this._direccion}`); }
  funcion_MostrarCorreo() { console.log(` Correo electrónico: ${this._correo}`); }
  funcion_MostrarEstado() { console.log(`Estado activo: ${this._activo}`); }

 
  #esMayorDeEdad() {
    return this.#edad >= 18;
  }
}
