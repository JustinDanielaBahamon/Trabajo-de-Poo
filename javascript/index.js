

class Persona {
  constructor(nombre, identificacion, genero, edad, rol) {
    this.nombre = nombre;
    this.identificacion = identificacion;
    this.genero = genero;
    this.edad = edad;
    this.rol = rol;
  }

  mostrarInformacion() {
    console.log(`Persona: ${this.nombre}, Rol: ${this.rol}`);
  }
}


class Empleado extends Persona {
  constructor(nombre, identificacion, genero, edad, rol, salario, cargo, añosExperiencia, areaTrabajo, tipoContrato) {
    super(nombre, identificacion, genero, edad, rol);
    this.salario = salario;
    this.cargo = cargo;
    this.añosExperiencia = añosExperiencia;
    this.areaTrabajo = areaTrabajo;
    this.tipoContrato = tipoContrato;
  }

  mostrarInformacion() {
    console.log(`Empleado: ${this.nombre}, Cargo: ${this.cargo}, Área: ${this.areaTrabajo}, Contrato: ${this.tipoContrato}`);
  }

  mostrarSalarioActual() {
    console.log(`El salario actual de ${this.nombre} es: ${this.salario}`);
  }

  calcularAumento(porcentaje) {
    this.salario += this.salario * (porcentaje / 100);
    console.log(`Nuevo salario con aumento del ${porcentaje}%: ${this.salario}`);
  }
}


class Health extends Empleado {
  constructor(nombre, identificacion, genero, edad, rol, salario, porcentaje, entidad, codigoEPS, activo) {
    super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Oficina", "Indefinido");
    this.porcentaje = porcentaje;
    this.entidad = entidad;
    this.codigoEPS = codigoEPS;
    this.activo = activo;
    this.aporteSalud = this.calcularAporte(salario);
  }

  calcularAporte(salario) {
    return salario * this.porcentaje;
  }

  mostrarInformacion() {
    console.log(`Empleado ${this.nombre} está afiliado a ${this.entidad} con un aporte del ${this.porcentaje * 100}%`);
  }

  actualizarAporte() {
    this.aporteSalud = this.calcularAporte(this.salario);
    console.log(`El nuevo aporte de salud de ${this.nombre} es: ${this.aporteSalud}`);
  }
}


class Pension extends Empleado {
  constructor(nombre, identificacion, genero, edad, rol, salario, porcentaje, fondoPension, codigoFondo, voluntaria) {
    super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Administración", "Indefinido");
    this.porcentaje = porcentaje;
    this.fondoPension = fondoPension;
    this.codigoFondo = codigoFondo;
    this.voluntaria = voluntaria;
    this.aportePension = this.calcularAporte(salario);
  }

  calcularAporte(salario) {
    return salario * this.porcentaje;
  }

  mostrarInformacion() {
    console.log(`Empleado ${this.nombre} aporta al fondo ${this.fondoPension} con un porcentaje del ${this.porcentaje * 100}%`);
  }

  mostrarResumenPension() {
    console.log(`Empleado: ${this.nombre}`);
    console.log(`Fondo: ${this.fondoPension}`);
    console.log(`Aporte: ${this.aportePension}`);
    console.log(`Voluntaria: ${this.voluntaria}`);
  }
}


class ARL extends Empleado {
  constructor(nombre, identificacion, genero, edad, rol, salario, porcentaje, nivelRiesgo, nombreARL, activo) {
    super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 3, "Seguridad", "Fijo");
    this.porcentaje = porcentaje;
    this.nivelRiesgo = nivelRiesgo;
    this.nombreARL = nombreARL;
    this.activo = activo;
    this.aporteARL = this.calcularAporte(salario);
  }

  calcularAporte(salario) {
    return salario * this.porcentaje;
  }

  mostrarInformacion() {
    console.log(`Empleado ${this.nombre} está afiliado a la ARL ${this.nombreARL}, nivel de riesgo ${this.nivelRiesgo}.`);
  }

  mostrarResumenARL() {
    console.log(`Empleado: ${this.nombre}`);
    console.log(`ARL: ${this.nombreARL}`);
    console.log(`Nivel de Riesgo: ${this.nivelRiesgo}`);
    console.log(`Aporte: ${this.aporteARL}`);
  }
}


console.log("=== SISTEMA DE EMPLEADOS ===\n");

const emp = new Empleado("Danny Bahamón", 123456, "Femenino", 25, "Desarrolladora", 2500000, "Programadora", 3, "TI", "Indefinido");
emp.mostrarInformacion();
emp.mostrarSalarioActual();
emp.calcularAumento(5);
console.log("\n-----------------------------\n");

const salud = new Health("Danny Bahamón", 123456, "Femenino", 25, "Desarrolladora", 2500000, 0.04, "Sura EPS", "EPS123", true);
salud.mostrarInformacion();
salud.actualizarAporte();
console.log("\n-----------------------------\n");

const pension = new Pension("Danny Bahamón", 123456, "Femenino", 25, "Desarrolladora", 2500000, 0.04, "Colpensiones", "PEN001", false);
pension.mostrarInformacion();
pension.mostrarResumenPension();
console.log("\n-----------------------------\n");

const arl = new ARL("Danny Bahamón", 123456, "Femenino", 25, "Desarrolladora", 2500000, 0.00522, "II", "ARL Sura", true);
arl.mostrarInformacion();
arl.mostrarResumenARL();

console.log("\n=== FIN DEL PROGRAMA ===");
