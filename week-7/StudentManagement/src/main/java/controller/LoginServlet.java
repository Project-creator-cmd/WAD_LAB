package controller;

import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class LoginServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String username = request.getParameter("username");
        String password = request.getParameter("password");

        response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        // Simple demo validation (we will replace with DB later)
        if ("admin".equals(username) && "admin".equals(password)) {
            out.println("<h2>Login Successful ✔</h2>");
            out.println("<a href='index.jsp'>Go Home</a>");
        } else {
            out.println("<h2>Invalid Credentials ❌</h2>");
            out.println("<a href='login.jsp'>Try Again</a>");
        }
    }
}