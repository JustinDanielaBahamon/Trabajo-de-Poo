 
import java.util.Date;

public class Health extends Empleado {
    
    private double aporteSalud;
    private double porcentaje;
    private boolean activo;
    private Date afiliadoDesde;
    private int nivelRiesgo;

    
    protected String entidad;
    protected String codigoEPS;
    protected String telefonoEPS;
    protected String direccionEPS;
    protected String representanteEPS;

   
    public String tipoPlan;
    public boolean tieneBeneficiarios;
    public String region;
    public String pais;
    public String estadoAfiliacion;

   
    public Health(String nombre, String identificacion, String genero, int edad, String rol,
                  double salario, double porcentaje, String entidad, String codigoEPS, boolean activo) {

        super(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Oficina", "Indefinido");

        
        this.porcentaje = porcentaje;
        this.activo = activo;
        this.afiliadoDesde = new Date();
        this.nivelRiesgo = 1;
        this.aporteSalud = calcularAporte(salario);

       
        this.entidad = entidad;
        this.codigoEPS = codigoEPS;
        this.telefonoEPS = "3100000000";
        this.direccionEPS = "Calle 10 #5-20";
        this.representanteEPS = "Administrador EPS";

       
        this.tipoPlan = "Contributivo";
        this.tieneBeneficiarios = true;
        this.region = "Sur";
        this.pais = "Colombia";
        this.estadoAfiliacion = "Activa";
    }

    public Health(boolean activo, String nombre, String identificacion, String genero, int edad, String rol, double salario, String cargo, int aniosExperiencia, String areaTrabajo, String tipoContrato) {
        super(nombre, identificacion, genero, edad, rol, salario, cargo, aniosExperiencia, areaTrabajo, tipoContrato);
        this.activo = activo;
    }

   
    public double getAporteSalud() { return aporteSalud; }
    public void setAporteSalud(double aporteSalud) { this.aporteSalud = aporteSalud; }

    public double getPorcentaje() { return porcentaje; }
    public void setPorcentaje(double porcentaje) { this.porcentaje = porcentaje; }

    public boolean isActivo() { return activo; }
    public void setActivo(boolean activo) { this.activo = activo; }

    public String getEntidad() { return entidad; }
    public void setEntidad(String entidad) { this.entidad = entidad; }

    public String getCodigoEPS() { return codigoEPS; }
    public void setCodigoEPS(String codigoEPS) { this.codigoEPS = codigoEPS; }

    
    private double calcularAporte(double salario) {
        return salario * porcentaje;
    }

   
    public double obtenerAporteActual() {
        return aporteSalud;
    }

   
    public double calcularAporteNuevo(double salarioNuevo) {
        return salarioNuevo * porcentaje;
    }

    
    public String obtenerEntidad() {
        return entidad;
    }

    
    public boolean verificarAfiliacion(String codigo) {
        return this.codigoEPS.equals(codigo);
    }

    
    @Override
    public void mostrarInformacion() {
        System.out.println("Empleado " + getNombre() +
                " está afiliado a " + entidad +
                " con un aporte del " + (porcentaje * 100) + "%");
    }

   
    public void mostrarEntidad() {
        System.out.println("Entidad de salud: " + entidad);
    }

    
    public void mostrarEstadoAfiliacion() {
        if (activo) {
            System.out.println(getNombre() + " tiene la afiliación activa ");
        } else {
            System.out.println(getNombre() + " tiene la afiliación inactiva ");
        }
    }

   
    public void actualizarPorcentaje(double nuevoPorcentaje) {
        this.porcentaje = nuevoPorcentaje;
        System.out.println("Nuevo porcentaje de salud: " + (porcentaje * 100) + "%");
    }

   
    public void actualizarAporte() {
        this.aporteSalud = calcularAporte(getSalario());
        System.out.println("El nuevo aporte de salud de " + getNombre() + " es: " + aporteSalud);
    }

   
    public void calcularRiesgo() {
        System.out.println("Método abstracto simulado: cada subclase de Health debe redefinir cómo calcula el riesgo.");
    }

    
    public String aumentarRiesgo(int nuevoNivel) {
        this.nivelRiesgo = nuevoNivel;
        return "Nivel de riesgo actualizado a " + nivelRiesgo;
    }

    
    public String mostrarNivelRiesgo() {
        return "El nivel de riesgo actual es " + nivelRiesgo;
    }

    
    public void imprimirDatosEPS() {
        System.out.println("EPS: " + entidad + ", Código: " + codigoEPS + ", Tel: " + telefonoEPS);
    }

    
    public void cambiarEstadoAfiliacion(String nuevoEstado) {
        this.estadoAfiliacion = nuevoEstado;
        System.out.println("Estado de afiliación actualizado a " + estadoAfiliacion);
    }
}
