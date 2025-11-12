

public class ARL extends Empleado {
    private double aporteARL;      
    private double porcentaje;  
    protected String nivelRiesgo;  
    public String nombreARL;     
    private boolean activo;     

    
    public ARL(String nombre, String identificacion, String genero, int edad, String rol,
        double salario, double porcentaje, String nivelRiesgo, String nombreARL, boolean activo) {

    super(nombre, identificacion, genero, edad, rol, salario, nombreARL, edad, nombreARL, nombreARL);

    this.porcentaje = porcentaje;
    this.nivelRiesgo = nivelRiesgo;
    this.nombreARL = nombreARL;
    this.activo = activo;
    this.aporteARL = calcularAporte(salario);
}


    public ARL(boolean activo, String nombre, String identificacion, String genero, int edad, String rol, double salario, String cargo, int aniosExperiencia, String areaTrabajo, String tipoContrato) {
        super(nombre, identificacion, genero, edad, rol, salario, cargo, aniosExperiencia, areaTrabajo, tipoContrato);
        this.activo = activo;
    }

    public double getAporteARL() {
        return aporteARL;
    }

    public void setAporteARL(double aporteARL) {
        this.aporteARL = aporteARL;
    }

    public double getPorcentaje() {
        return porcentaje;
    }

    public void setPorcentaje(double porcentaje) {
        this.porcentaje = porcentaje;
    }

    public String getNivelDeRiesgo() {
        return nivelRiesgo;
    }

    public void setNivelDeRiesgo(String nivelRiesgo) {
        this.nivelRiesgo = nivelRiesgo;
    }

    public String getNombreDeARL() {
        return nombreARL;
    }

    public void setNombreDeARL(String nombreARL) {
        this.nombreARL = nombreARL;
    }

    public boolean isActivo() {
        return activo;
    }

    public void setActivo(boolean activo) {
        this.activo = activo;
    }

    
    private double calcularAporte(double salario) {
        return salario * porcentaje;
    }

    
    @Override
    
    public void mostrarInformacion() {
        System.out.println(
            "Empleado " + getNombre()+
            " está afiliado a la ARL " + nombreARL +
            ", nivel de riesgo " + nivelRiesgo + "."
        );
    }

    
    public double obtenerAporteARL() {
        return aporteARL;
    }

    
    protected void mostrarNivelRiesgo() {
        System.out.println("Nivel de riesgo asignado: " + nivelRiesgo);
    }


    public void mostrarResumenARL() {
        System.out.println("Empleado: " + getNombre());
        System.out.println("ARL: " + nombreARL);
        System.out.println("Nivel de Riesgo: " + nivelRiesgo);
        System.out.println("Aporte: " + aporteARL);
        System.out.println("Activo: " + (activo ? "Sí" : "No"));
    }
}

