using System;

public class Pension : Empleado
{
    private double aportePension;
    private double porcentaje;
    protected string fondoPension;
    public string codigoFondo;
    private bool voluntaria;

    public Pension(string nombre, int identificacion, string genero, int edad, string rol, double salario,
                   double porcentaje, string fondoPension, string codigoFondo, bool voluntaria)
        : base(nombre, identificacion, genero, edad, rol, salario, "Empleado", 5, "Administración", "Indefinido")
    {
        this.porcentaje = porcentaje;
        this.fondoPension = fondoPension;
        this.codigoFondo = codigoFondo;
        this.voluntaria = voluntaria;
        this.aportePension = CalcularAporte(salario);
    }

    public double AportePension
    {
        get => aportePension;
        set => aportePension = value;
    }

    public double Porcentaje
    {
        get => porcentaje;
        set => porcentaje = value;
    }

    public string FondoPension
    {
        get => fondoPension;
        set => fondoPension = value;
    }

    public string CodigoFondo
    {
        get => codigoFondo;
        set => codigoFondo = value;
    }

    public bool Voluntaria
    {
        get => voluntaria;
        set => voluntaria = value;
    }

    private double CalcularAporte(double salario)
    {
        return salario * porcentaje;
    }

    public override void MostrarInformacion()
    {
        Console.WriteLine($"Empleado {Nombre} aporta al fondo {fondoPension} con un porcentaje del {porcentaje * 100}%");
    }

    public double ObtenerAporteActual()
    {
        return aportePension;
    }

    protected void MostrarFondo()
    {
        Console.WriteLine($"Fondo de pensión asignado: {fondoPension}");
    }

    public void MostrarResumenPension()
    {
        Console.WriteLine($"Empleado: {Nombre}");
        Console.WriteLine($"Fondo: {fondoPension}");
        Console.WriteLine($"Aporte: {aportePension}");
        Console.WriteLine($"Voluntaria: {voluntaria}");
    }
}
