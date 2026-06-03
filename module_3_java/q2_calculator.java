import java.util.Scanner;

public class q2_calculator {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        System.out.println("enter first number");
        int n1 = scanner.nextInt();

        System.out.println("enter second number");
        int n2 = scanner.nextInt();

        System.out.println("enter operator");
        char op=scanner.next().charAt(0);

        switch(op){
            case '+':
                System.out.println(n1+n2);

        }
    }
}