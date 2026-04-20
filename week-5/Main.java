import dao.UserDAO;
import java.util.List;
import java.util.Scanner;
import model.User;

public class Main {
    public static void main(String[] args) {
        UserDAO dao = new UserDAO();
        Scanner scanner = new Scanner(System.in);

        while (true) {
            System.out.println("\n===== USER MENU =====");
            System.out.println("1. Insert User");
            System.out.println("2. Update User");
            System.out.println("3. Delete User");
            System.out.println("4. View All Users");
            System.out.println("5. Exit");
            System.out.print("Choose an option: ");

            int choice = scanner.nextInt();
            scanner.nextLine(); // consume newline

            try {
                switch (choice) {
                    case 1:
                        System.out.print("Enter ID: ");
                        int id = scanner.nextInt();
                        scanner.nextLine();
                        System.out.print("Enter Name: ");
                        String name = scanner.nextLine();
                        System.out.print("Enter Email: ");
                        String email = scanner.nextLine();
                        System.out.print("Enter Password: ");
                        String password = scanner.nextLine();

                        dao.insertUser(new User(id, name, email, password));
                        System.out.println("User inserted successfully!");
                        break;

                    case 2:
                        System.out.print("Enter Email of user to update: ");
                        String updateEmail = scanner.nextLine();
                        User userToUpdate = dao.getUserByEmail(updateEmail);
                        if (userToUpdate != null) {
                            System.out.print("Enter new Name: ");
                            userToUpdate.setName(scanner.nextLine());
                            System.out.print("Enter new Password: ");
                            userToUpdate.setPassword(scanner.nextLine());
                            dao.updateUser(userToUpdate);
                            System.out.println("User updated successfully!");
                        } else {
                            System.out.println("User not found.");
                        }
                        break;

                    case 3:
                        System.out.print("Enter Email of user to delete: ");
                        String deleteEmail = scanner.nextLine();
                        dao.deleteUser(deleteEmail);
                        System.out.println("User deleted successfully!");
                        break;

                    case 4:
                        List<User> users = dao.getAllUsers();
                        if (users.isEmpty()) {
                            System.out.println("No users found.");
                        } else {
                            users.forEach(u -> System.out.println(
                                u.getId() + " - " + u.getName() + " : " + u.getEmail()
                            ));
                        }
                        break;

                    case 5:
                        System.out.println("Exiting program...");
                        scanner.close();
                        return;

                    default:
                        System.out.println("Invalid choice. Try again.");
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
}
