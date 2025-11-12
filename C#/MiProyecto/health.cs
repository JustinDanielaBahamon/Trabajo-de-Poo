using System;

public class Health : Empleado
{
    private double aporteSalud;
    private double porcentaje;
    protected string entidad;
    public string codigoEPS;
    private bool activo;

    public Health(string nombre, int identificacion, string genero, int edad, string rol, double salario,
                  double porcentaje, string entidad, string codigoEPS, bool activo)
        : base(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Oficina", "Indefinido")
    {
        this.porcentaje = porcentaje;
        this.entidad = entidad;
        this.codigoEPS = codigoEPS;
        this.activo = activo;
        this.aporteSalud = CalcularAporte(salario);
    }

    public double AporteSalud
    {
        get => aporteSalud;
        set => aporteSalud = value;
    }

    public double Porcentaje
    {
        get => porcentaje;
        set => porcentaje = value;
    }

    public string Entidad
    {
        get => entidad;
        set => entidad = value;
    }

    public string CodigoEPS
    {
        get => codigoEPS;
        set => codigoEPS = value;
    }

    public bool Activo
    {
        get => activo;
        set => activo = value;
    }


    private double CalcularAporte(double salario)
    {
        return salario * porcentaje;
    }

    public override void MostrarInformacion()
    {
        Console.WriteLine($"Empleado {Nombre} está afiliado a {entidad} con un aporte del {porcentaje * 100}%");
    }

    public double ObtenerAporteActual()
    {
        return aporteSalud;
    }

    protected void MostrarEntidad()
    {
        Console.WriteLine($"Entidad de salud: {entidad}");
    }

    public void ActualizarAporte()
    {
        aporteSalud = CalcularAporte(Salario);
        Console.WriteLine($"El nuevo aporte de salud de {Nombre} es: {aporteSalud}");
    }
}
