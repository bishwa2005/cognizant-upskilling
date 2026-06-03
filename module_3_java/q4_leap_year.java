import java.util.*;

public class q4_leap_year {
    public static void main(String[] args) {
        Scanner scanner=new Scanner(System.in);
        System.out.println("enter the year");
        int n=scanner.nextInt();

        if(n%4==0 && n%100!=0 || n%400==0){
            System.out.println("leap year");
        }
        else{
            System.out.println("non leap");
        }
    }
}
