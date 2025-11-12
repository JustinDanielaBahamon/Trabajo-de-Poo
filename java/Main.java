public class Main {
    public static void main(String[] args) {
        System.out.println("=== SISTEMA DE EMPLEADOS ===\n");

    
        Empleado emp = new Empleado(
            "Danny Bahamón",
            "123456",             
            "Femenino",
            25,
            "Desarrolladora",
            2500000,
            "Programadora",
            3,
            "TI",
            "Indefinido"
        );

        emp.mostrarInformacion();
        emp.mostrarSalarioActual();
        emp.calcularAumento(5); 
        System.out.println("\n-----------------------------\n");

        
        Health salud = new Health(
            "Danny Bahamón",
            "123456",           
            "Femenino",
            25,
            "Desarrolladora",
            2500000,
            0.04,
            "Sura EPS",
            "EPS123",
            true
        );

        salud.mostrarInformacion();
        salud.actualizarAporte();
        System.out.println("\n-----------------------------\n");

       
        Pension pension = new Pension(
            "Danny Bahamón",
            "123456",           
            "Femenino",
            25,
            "Desarrolladora",
            2500000,
            0.04,
            "Colpensiones",
            "col1223",
            false
        );

        pension.mostrarInformacion();
        pension.mostrarResumenPension();
        System.out.println("\n-----------------------------\n");

        ARL arl = new ARL(
            "Danny Bahamón",
            "123456",           
            "Femenino",
            25,
            "Desarrolladora",
            2500000,
            0.00522,
            "II",
            "ARL Sura",
            true
        );

        arl.mostrarInformacion();
        arl.mostrarResumenARL();

        System.out.println("\n=== FIN DEL PROGRAMA ===");
    }
}
