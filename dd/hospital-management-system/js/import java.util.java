import java.util.Scanner;

public class YearCalendar {

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        System.out.print("Enter year: ");
        int year = input.nextInt();

        System.out.print("Enter first day of the year (0=Sun,1=Mon,...6=Sat): ");
        int firstDay = input.nextInt();

        int startDay = firstDay;

        for (int month = 1; month <= 12; month++) {

            int days = getNumberOfDays(month, year);

            System.out.println("\n-----------------------------");
            System.out.println(getMonthName(month) + " " + year);
            System.out.println("Sun Mon Tue Wed Thu Fri Sat");

            for (int i = 0; i < startDay; i++) {
                System.out.print("    ");
            }

            for (int day = 1; day <= days; day++) {
                System.out.printf("%3d ", day);

                if ((day + startDay) % 7 == 0) {
                    System.out.println();
                }
            }

            startDay = (startDay + days) % 7;
            System.out.println();
        }
    }

    public static int getNumberOfDays(int month, int year) {

        switch (month) {
            case 1: return 31;
            case 2:
                if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0))
                    return 29;
                else
                    return 28;
            case 3: return 31;
            case 4: return 30;
            case 5: return 31;
            case 6: return 30;
            case 7: return 31;
            case 8: return 31;
            case 9: return 30;
            case 10: return 31;
            case 11: return 30;
            case 12: return 31;
        }

        return 0;
    }

    public static String getMonthName(int month) {

        String[] months = {"January","February","March","April","May","June",
                           "July","August","September","October","November","December"};

        return months[month - 1];
    }
}