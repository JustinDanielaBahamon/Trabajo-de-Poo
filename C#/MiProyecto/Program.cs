// See https://aka.ms/new-console-template for more information

class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("=== SISTEMA DE EMPLEADOS ===\n");

        
        Empleado emp = new Empleado(

            nombre: "Danny Bahamón",
            identificacion: 123456,
            genero: "Femenino",
            edad: 25,
            rol: "Desarrolladora",
            salario: 2500000,
            cargo: "Programadora",
            añosExperiencia: 3,
            areaTrabajo: "TI",
            tipoContrato: "Indefinido"
        );

        emp.MostrarInformacion();
        emp.MostrarSalarioActual();
        emp.CalcularAumento(5); 
        Console.WriteLine("\n-----------------------------\n");

        // ❤️ Salud
        Health salud = new Health(
            nombre: "Danny Bahamón",
            identificacion: 123456,
            genero: "Femenino",
            edad: 25,
            rol: "Desarrolladora",
            salario: 2500000,
            porcentaje: 0.04,
            entidad: "Sura EPS",
            codigoEPS: "EPS123",
            activo: true
        );

        salud.MostrarInformacion();
        salud.ActualizarAporte();
        Console.WriteLine("\n-----------------------------\n");

        
        Pension pension = new Pension(
            nombre: "Danny Bahamón",
            identificacion: 123456,
            genero: "Femenino",
            edad: 25,
            rol: "Desarrolladora",
            salario: 2500000,
            porcentaje: 0.04,
            fondoPension: "Colpensiones",
            codigoFondo: "PEN001",
            voluntaria: false
        );

        pension.MostrarInformacion();
        pension.MostrarResumenPension();
        Console.WriteLine("\n-----------------------------\n");

        
        ARL arl = new ARL(
            nombre: "Danny Bahamón",
            identificacion: 123456,
            genero: "Femenino",
            edad: 25,
            rol: "Desarrolladora",
            salario: 2500000,
            porcentaje: 0.00522,
            nivelRiesgo: "II",
            nombreARL: "ARL Sura",
            activo: true
        );

        arl.MostrarInformacion();
        arl.MostrarResumenARL();

        Console.WriteLine("\n=== FIN DEL PROGRAMA ===");
    }
}




