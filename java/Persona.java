
public abstract class Persona {

    private String nombre;
    private String identificacion;
    private String genero;
    private int edad;
    private String documentoPrivado; 

    public String getDocumentoPrivado() {
        return documentoPrivado;
    }

    public void setDocumentoPrivado(String documentoPrivado) {
        this.documentoPrivado = documentoPrivado;
    }

   
    protected String rol;
    protected String telefono;
    protected String direccion;
    protected String correo;
    protected boolean activo;

    
    public Persona(String nombre, String identificacion, String genero, int edad, String rol) {
        this.nombre = nombre;
        this.identificacion = identificacion;
        this.genero = genero;
        this.edad = edad;
        this.rol = rol;

        
        this.telefono = "No registrado";
        this.direccion = "Desconocida";
        this.correo = "No disponible";
        this.activo = true;
        this.documentoPrivado = "DOC-" + identificacion;
    }

    

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getIdentificacion() { return identificacion; }
    public void setIdentificacion(String identificacion) { this.identificacion = identificacion; }

    public String getGenero() { return genero; }
    public void setGenero(String genero) { this.genero = genero; }

    public int getEdad() { return edad; }
    public void setEdad(int edad) { this.edad = edad; }

    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }

    

   
    public abstract void mostrarInformacion();

    
    public String obtenerNombreCompleto() {
        return " Nombre completo: " + nombre;
    }

    
    public void saludar() {
        System.out.println(" Hola, soy " + nombre + " y tengo " + edad + " años.");
    }

   
    public void actualizarEdad(int nuevaEdad) {
        this.edad = nuevaEdad;
        System.out.println(" La edad de " + nombre + " fue actualizada a " + edad + " años.");
    }

    
    public boolean compararEdad(int otraEdad) {
        return this.edad > otraEdad;
    }

    
    public String funcion_NombreCompleto() { return nombre.toUpperCase(); }
    public boolean funcion_MayorDeEdad() { return edad >= 18; }
    public char funcion_InicialNombre() { return nombre.charAt(0); }
    public int funcion_AniosParaMeta(int edadMeta) { return edadMeta - edad; }
    public String funcion_Descripcion() { 
        return nombre + " (" + edad + " años, " + genero + ", " + rol + ")";
    }

   
    public void funcion_MostrarSaludo() { 
        System.out.println(" ¡Hola " + nombre + "! Bienvenida a la empresa."); 
    }

    public void funcion_MostrarRol() { 
        System.out.println(" Rol asignado: " + rol); 
    }

    public void funcion_MostrarDireccion() { 
        System.out.println(" Dirección actual: " + direccion); 
    }

    public void funcion_MostrarCorreo() { 
        System.out.println("Correo electrónico: " + correo); 
    }

    public void funcion_MostrarEstado() { 
        System.out.println("Estado activo: " + activo); 
    }

    
    private boolean esMayorDeEdad() {
        return edad >= 18;
    }

    
    public final void mostrarDocumentoPrivado() {
        System.out.println("Documento interno: " + documentoPrivado);
    }
}