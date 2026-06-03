import java.util.*;

public class q5_multiplication_table {
    public static void main(String[] args) {
        Scanner scanner=new Scanner(System.in);
        System.out.println("enter any number");
        int n=scanner.nextInt();

        for(int i=1;i<=10;i++){
            System.out.println(n*i);
        }
    }
}
