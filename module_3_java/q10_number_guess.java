import java.util.Random;
import java.util.Scanner;

public class q10_number_guess {
    public static void main(String[] args) {
        Random rand = new Random();
        int randomNum = rand.nextInt(100 - 1 + 1) + 1;

        Scanner scanner = new Scanner(System.in);
        
        while(true){
            System.out.println("enter any number between 1 to 100");
            int n = scanner.nextInt();
            if(n>randomNum) System.out.println("too high");
            else if(n<randomNum) System.out.println("too low");
            else if(n==randomNum){
                System.out.println("correct");
                break;
            }
        }
    }
}
