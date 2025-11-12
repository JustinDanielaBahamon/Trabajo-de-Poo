using System;

public class ARL : Empleado
{
    
    private double aporteARL;         
    private double porcentaje;
    protected string nivelRiesgo;     
    public string nombreARL;         
    private bool activo;              

    public ARL(string nombre, int identificacion, string genero, int edad, string rol, double salario,
               double porcentaje, string nivelRiesgo, string nombreARL, bool activo)
        : base(nombre, identificacion, genero, edad, rol, salario, "Empleado", 3, "Seguridad", "Fijo")
    {
        this.porcentaje = porcentaje;
        this.nivelRiesgo = nivelRiesgo;
        this.nombreARL = nombreARL;
        this.activo = activo;
        this.aporteARL = CalcularAporte(salario);
    }

    public double AporteARL
    {
        get { return aporteARL; }
        set { aporteARL = value; }
    }

    public double Porcentaje
    {
        get { return porcentaje; }
        set { porcentaje = value; }
    }

    public string NivelRiesgo
    {
        get { return nivelRiesgo; }
        set { nivelRiesgo = value; }
    }

    public string NombreARL
    {
        get { return nombreARL; }
        set { nombreARL = value; }
    }

    public bool Activo
    {
        get { return activo; }
        set { activo = value; }
    }

    private double CalcularAporte(double salario)
    {
        return salario * porcentaje;
    }

    public override void MostrarInformacion()
    {
        Console.WriteLine($"Empleado {Nombre} está afiliado a la ARL {nombreARL}, nivel de riesgo {nivelRiesgo}.");
    }

       public double ObtenerAporteARL()
    {
        return aporteARL;
    }

    protected void MostrarNivelRiesgo()
    {
        Console.WriteLine($"Nivel de riesgo asignado: {nivelRiesgo}");
    }

    public void MostrarResumenARL()
    {
        Console.WriteLine($"Empleado: {Nombre}\nARL: {nombreARL}\nNivel de Riesgo: {nivelRiesgo}\nAporte: {aporteARL}");
    }
}





    
       