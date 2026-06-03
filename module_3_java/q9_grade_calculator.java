import java.util.*;

public class q9_grade_calculator {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("enter the marks");
        int n=scanner.nextInt();

        if(n>=90 && n<100) System.out.println('A');
        if(n>=80 && n<90) System.out.println('B');
        if(n>=70 && n<80) System.out.println('C');
        if(n>=60 && n<70) System.out.println('D');
        if(n<60) System.out.println('F');

    }
}
