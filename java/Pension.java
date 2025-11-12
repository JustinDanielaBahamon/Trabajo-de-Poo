
public class Pension extends Empleado {

    
    private double aportePension;
    private double porcentaje;
    private boolean voluntaria;
    private boolean activo;
    private String tipoFondo;

    protected String fondoPension;
    protected String codigoFondo;
    protected String telefonoFondo;
    protected String direccionFondo;
    protected String representanteFondo;

    
    public String tipoPlan;
    public String region;
    public String pais;
    public String estadoAfiliacion;
    public String fechaAfiliacion;

    public Pension(String nombre,String identificacion,String genero,int edad, String rol,double salario,double porcentaje,String fondoPension,
    String codigoFondo,boolean voluntaria) {
        super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Administración", "Indefinido");

        this.porcentaje = porcentaje;
        this.voluntaria = voluntaria;
        this.activo = true;
        this.tipoFondo = "Obligatorio";
        this.aportePension = calcularAporte(salario);

        
        this.fondoPension = fondoPension;
        this.codigoFondo = codigoFondo;
        this.telefonoFondo = "3121234567";
        this.direccionFondo = "Cra 10 #5-22";
        this.representanteFondo = "Administrador Fondo";

      
        this.tipoPlan = "Ahorro Individual";
        this.region = "Centro";
        this.pais = "Colombia";
        this.estadoAfiliacion = "Activa";
        this.fechaAfiliacion = java.time.LocalDate.now().toString();
    }

    public Pension(String nombre, String identificacion, String genero, int edad, String rol, double salario, String cargo, int aniosExperiencia, String areaTrabajo, String tipoContrato) {
        super(nombre, identificacion, genero, edad, rol, salario, cargo, aniosExperiencia, areaTrabajo, tipoContrato);
    }

   
    public double getAportePension() { return aportePension; }
    public void setAportePension(double valor) { this.aportePension = valor; }

    public double getPorcentaje() { return porcentaje; }
    public void setPorcentaje(double valor) { this.porcentaje = valor; }

    public boolean isVoluntaria() { return voluntaria; }
    public void setVoluntaria(boolean valor) { this.voluntaria = valor; }

    
    private double calcularAporte(double salario) {
        return salario * this.porcentaje;
    }


    public double obtenerAporteActual() {
        return this.aportePension;
    }
    
    public double calcularAporteNuevo(double nuevoSalario) {
        return nuevoSalario * this.porcentaje;
    }

    public String obtenerFondo() {
        return this.fondoPension;
    }

    public boolean verificarCodigo(String codigo) {
        return this.codigoFondo.equals(codigo);
    }

    @Override
    public void mostrarInformacion() {
        System.out.println("Empleado " + getNombre() + 
            " aporta al fondo " + fondoPension +
            " con un porcentaje del " + (porcentaje * 100) + "%");
    }

    
    public void mostrarFondo() {
        System.out.println("Fondo de pensión asignado: " + fondoPension);
    }

    
    public void actualizarPorcentaje(double nuevoPorcentaje) {
        this.porcentaje = nuevoPorcentaje;
        System.out.println("Nuevo porcentaje de pensión: " + (porcentaje * 100) + "%");
    }

   
    public void mostrarResumenPension() {
        System.out.println("Empleado: " + getNombre());
        System.out.println("Fondo: " + fondoPension);
        System.out.println("Aporte actual: " + aportePension);
        System.out.println("Voluntaria: " + (voluntaria ? "Sí" : "No"));
    }

    public void cambiarEstadoAfiliacion(String estado) {
        this.estadoAfiliacion = estado;
        System.out.println("Estado de afiliación actualizado a " + estadoAfiliacion);
    }

    public void calcularBeneficio() {
        System.out.println("Método abstracto simulado: las subclases deben redefinir cómo se calcula el beneficio.");
    }

    public String obtenerTipoFondo() {
        return tipoFondo;
    }

    public String modificarTipoFondo(String nuevoTipo) {
        this.tipoFondo = nuevoTipo;
        return "Tipo de fondo cambiado a " + this.tipoFondo;
    }

    public void imprimirDatosFondo() {
        System.out.println("Fondo: " + fondoPension + 
            ", Código: " + codigoFondo + 
            ", Tel: " + telefonoFondo);
    }

    public void notificarCambio() {
        System.out.println("Notificación enviada a " + getNombre() + " sobre su pensión.");
    }

    public boolean isActivo() {
        return activo;
    }

    public void setActivo(boolean activo) {
        this.activo = activo;
    }
}
