import java.util.*;

public class q11_factorial {
    public static void main(String[] args) {
        Scanner scanner=new Scanner(System.in);
        System.out.println("enter number");
        int n=scanner.nextInt();
        int fact=1;
        for(int i=1;i<=n;i++){
            fact*=i;
        }

        System.out.println(fact);
    }
}
