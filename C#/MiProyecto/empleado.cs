using System;

public class Empleado : Persona
{
    private double salario;
    private string cargo;
    private int añosExperiencia;
    protected string areaTrabajo;
    public string tipoContrato;

    public Empleado(string nombre, int identificacion, string genero, int edad, string rol, 
                    double salario, string cargo, int añosExperiencia, string areaTrabajo, string tipoContrato)
        : base(nombre, identificacion, genero, edad, rol)
    {
        this.salario = salario;
        this.cargo = cargo;
        this.añosExperiencia = añosExperiencia;
        this.areaTrabajo = areaTrabajo;
        this.tipoContrato = tipoContrato;
    }

    public double Salario
    {
        get { return salario; }
        set { salario = value; }
    }

    public string Cargo
    {
        get { return cargo; }
        set { cargo = value; }
    }

    public int AñosExperiencia
    {
        get { return añosExperiencia; }
        set { añosExperiencia = value; }
    }

    public string AreaTrabajo
    {
        get { return areaTrabajo; }
        set { areaTrabajo = value; }
    }

    public string TipoContrato
    {
        get { return tipoContrato; }
        set { tipoContrato = value; }
    }

    public override void MostrarInformacion()
    {
        Console.WriteLine($"Empleado: {Nombre}, Cargo: {cargo}, Área: {areaTrabajo}, Contrato: {tipoContrato}");
    }

    public void CalcularAumento(double porcentaje)
    {
        salario += salario * (porcentaje / 100);
        Console.WriteLine($"Nuevo salario con aumento del {porcentaje}%: {salario}");
    }

    protected void MostrarArea()
    {
        Console.WriteLine($"Área de trabajo: {areaTrabajo}");
    }

    public void MostrarSalarioActual()
    {
        Console.WriteLine($"El salario actual de {Nombre} es: {salario}")                                                                                                                               ;
    }

    public void ActualizarCargo(string nuevoCargo)
    {
        cargo = nuevoCargo;
        Console.WriteLine($"El nuevo cargo de {Nombre} es: {cargo}");
    }


    private double CalcularBonificacion()
    {
        return salario * 0.10;
    }

    public double ObtenerSalarioTotal()
    {
        return salario + CalcularBonificacion();
    }

    public bool TieneAltaExperiencia()
    {
        return añosExperiencia >= 5;
    }

    public string DescribirEmpleado()
    {
        return $"{Nombre} trabaja como {cargo} en el área de {areaTrabajo} con contrato {tipoContrato}.";
    }

    public double CalcularSalarioMensual()
    {
        return salario / 12;
    }
}

