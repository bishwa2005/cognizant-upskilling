import java.util.*;

public class q3_odd_even {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("enter the number");
        int n=scanner.nextInt();

        if(n%2==1) System.out.println("odd");
        else System.out.println("even");
    }
}
