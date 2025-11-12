

public class Empleado extends Persona {

    private double salario;
    private String cargo;
    private int aniosExperiencia;

    public String areaTrabajo;
    public String tipoContrato;

   
    protected double bonoExtra;

    
    public Empleado(String nombre, String identificacion, String genero, int edad, String rol,
        double salario, String cargo, int aniosExperiencia, String areaTrabajo, String tipoContrato) 
    {

    super(nombre, identificacion, genero, edad, rol); 
    this.salario = salario;
    this.cargo = cargo;
    this.aniosExperiencia = aniosExperiencia;
    this.areaTrabajo = areaTrabajo;
    this.tipoContrato = tipoContrato;
    this.bonoExtra = 200.0;
   }

    public double getSalario() { return salario; }
    public void setSalario(double salario) { this.salario = salario; }

    public String getCargo() { return cargo; }
    public void setCargo(String cargo) { this.cargo = cargo; }

    public int getAniosExperiencia() { return aniosExperiencia; }
    public void setAniosExperiencia(int aniosExperiencia) { this.aniosExperiencia = aniosExperiencia; }

    public String getAreaTrabajo() { return areaTrabajo; }
    public void setAreaTrabajo(String areaTrabajo) { this.areaTrabajo = areaTrabajo; }

    public String getTipoContrato() { return tipoContrato; }
    public void setTipoContrato(String tipoContrato) { this.tipoContrato = tipoContrato; }

   
    @Override
    public void mostrarInformacion() {
        System.out.println(" Empleado: " + getNombre() + ", Cargo: " + cargo +
                ", Área: " + areaTrabajo + ", Contrato: " + tipoContrato);
    }

    
    public void calcularAumento(double porcentaje) {
        salario += salario * (porcentaje / 100);
        System.out.println(" Nuevo salario con aumento del " + porcentaje + "%: " + salario);
    }


    public void mostrarArea() {
        System.out.println(" Área de trabajo: " + areaTrabajo);
    }


    public String obtenerExperienciaTexto() {
        return " Experiencia laboral: " + aniosExperiencia + " años";
    }

    
    public double calcularPagoExtra(int horasExtras) {
        return horasExtras * 20000 + bonoExtra;
    }

  

    
    public double obtenerSalarioTotal() {
        return salario + calcularBonificacion();
    }

  
    public double calcularSalarioMensual(int meses) {
        return salario / meses;
    }

 
    public void mostrarResumen() {
        System.out.println("Empleado " + getNombre() + ", contrato: " + tipoContrato + ", área: " + areaTrabajo);
    }

  
    public void actualizarCargo(String nuevoCargo) {
        this.cargo = nuevoCargo;
        System.out.println(" El nuevo cargo de " + getNombre() + " es: " + cargo);
    }

   public void mostrarSalarioActual() {
    System.out.println(" Salario actual: " + salario);
}

    public boolean tieneAltaExperiencia() {
        return aniosExperiencia >= 5;
    }

    private double calcularBonificacion() {
        return salario * 0.1;
    }
}
