using System;

public abstract class Persona
{
    private string nombre;
    private int identificacion;
    private string genero;
    private int edad;
    protected string rol;   

    protected Persona(string nombre, int identificacion, string genero, int edad, string rol)
    {
        this.nombre = nombre;
        this.identificacion = identificacion;
        this.genero = genero;
        this.edad = edad;
        this.rol = rol;
    }

    public string Nombre
    {
        get { return nombre; }
        set { nombre = value; }
    }

    public int Identificacion
    {
        get { return identificacion; }
        set { identificacion = value; }
    }

    public string Genero
    {
        get { return genero; }
        set { genero = value; }
    }

    public int Edad
    {
        get { return edad; }
        set { edad = value; }
    }

    public string Rol
    {
        get { return rol; }
        set { rol = value; }
    }

    public abstract void MostrarInformacion();

    public string ObtenerNombreCompleto()
    {
        return $"Nombre completo: {nombre}";
    }

    public void Saludar()
    {
        Console.WriteLine($"Hola, soy {nombre} y tengo {edad} años.");
    }

    public void ActualizarEdad(int nuevaEdad)
    {
        edad = nuevaEdad;
        Console.WriteLine($"La edad de {nombre} ha sido actualizada a {edad} años.");
    }

    public bool CompararEdad(int otraEdad)
    {
        return edad > otraEdad;
    }

    protected void MostrarRol()
    {
        Console.WriteLine($"Rol: {rol}");
    }

    private bool EsMayorDeEdad()
    {
        return edad >= 18;
    }

    public string Funcion_NombreCompleto()
    {
        return nombre.ToUpper();
    }

    public bool Funcion_MayorDeEdad()
    {
        return edad >= 18;
    }

    public char Funcion_InicialNombre()
    {
        return nombre.Length > 0 ? nombre[0] : '?';
    }

    public int Funcion_AniosParaMeta(int edadMeta)
    {
        return edadMeta > edad ? edadMeta - edad : 0;
    }

    public string Funcion_Descripcion()
    {
        return $"{nombre} ({edad} años, género: {genero}, rol: {rol})";
    }
}











