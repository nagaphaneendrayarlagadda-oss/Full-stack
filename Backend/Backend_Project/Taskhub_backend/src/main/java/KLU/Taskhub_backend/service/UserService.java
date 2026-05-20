package KLU.Taskhub_backend.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import KLU.Taskhub_backend.dto.SigninRequest;
import KLU.Taskhub_backend.model.Menus;
import KLU.Taskhub_backend.model.Users;
import KLU.Taskhub_backend.repo.MenuRepository;
import KLU.Taskhub_backend.repo.UserRepository;

@Service
public class UserService {

    @Autowired
    UserRepository UR;

    @Autowired
    MenuRepository menuRepository;

    @Autowired
    JwtService Jwt;

    // SIGNUP
    public Object signup(Users U) {

        Map<String, Object> res = new HashMap<>();

        try {

            Long id = UR.checkByEmail(U.getEmail());

            if (id != null) {

                res.put("code", 501);
                res.put("message", "Email already exists");

            } else {

                U.setRole(1);
                U.setStatus(1);

                UR.save(U);

                res.put("code", 200);
                res.put("message", "Registered successfully");
            }

        } catch (Exception e) {

            res.put("code", 500);
            res.put("message", e.getMessage());
        }

        return res;
    }

    // SIGNIN
    public Object signin(SigninRequest req) {

        Map<String, Object> res = new HashMap<>();

        try {

            String email = req.getEmail();
            String password = req.getPassword();

            Integer role = UR.validateCredentials(email, password);

            if (role != null) {

                String token = Jwt.generateJWT(email, role);

                res.put("code", 200);
                res.put("message", "Login success");
                res.put("jwt", token);

            } else {

                res.put("code", 404);
                res.put("message", "Invalid credentials");
            }

        } catch (Exception e) {

            res.put("code", 500);
            res.put("message", e.getMessage());
        }

        return res;
    }

    // GET ALL USERS
    public Object getAllUsers(int page, int size, String token) {

        Map<String, Object> response = new HashMap<>();

        try {

            Jwt.validateJWT(token);

            Pageable pageable = PageRequest.of(
                    page - 1,
                    size,
                    Sort.by("id").ascending());

            Page<Users> users = UR.findAll(pageable);

            response.put("code", 200);
            response.put("page", page);
            response.put("size", size);
            response.put("totalpages", users.getTotalPages());
            response.put("users", users.getContent());

        } catch (Exception e) {

            response.put("code", 500);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // GET MENU
    public List<MenuItem> getMenu(String token) {

        if (token == null || token.isBlank()) {
            throw new IllegalArgumentException("Missing Token header");
        }

        try {

            Map<String, Object> payload = Jwt.validateJWT(token);

            Integer role = (Integer) payload.get("role");

            if (role == null) {
                throw new RuntimeException("Invalid user role");
            }

            List<Menus> menus = menuRepository.findByRole(role);

            return menus.stream()
                    .map(menu -> {

                        String label = menu.getName() != null
                                ? menu.getName()
                                : menu.getMenu();

                        String rawPath = menu.getMenu() != null
                                && !menu.getMenu().isBlank()
                                        ? menu.getMenu()
                                        : label;

                        return new MenuItem(
                                label,
                                "/" + rawPath.toLowerCase().replaceAll("\\s+", "-"));
                    })
                    .collect(Collectors.toList());

        } catch (Exception e) {

            throw new RuntimeException(
                    "Failed to validate token: " + e.getMessage(), e);
        }
    }

    // PUBLIC MENU
    public List<MenuItem> getPublicMenu() {

        List<Menus> menus = menuRepository.findAll();

        return menus.stream()
                .map(menu -> {

                    String label = menu.getName() != null
                            ? menu.getName()
                            : menu.getMenu();

                    String rawPath = menu.getMenu() != null
                            && !menu.getMenu().isBlank()
                                    ? menu.getMenu()
                                    : label;

                    return new MenuItem(
                            label,
                            "/" + rawPath.toLowerCase().replaceAll("\\s+", "-"));
                })
                .collect(Collectors.toList());
    }

    // USER INFO
    public Object uinfo(String token) {

        Map<String, Object> res = new HashMap<>();

        try {

            Map<String, Object> payload = Jwt.validateJWT(token);

            String email = (String) payload.get("username");

            Users user = UR.findByEmail(email);

            if (user == null) {

                res.put("code", 404);
                res.put("message", "User not found");

                return res;
            }

            res.put("code", 200);
            res.put("name", user.getFullname());

        } catch (Exception e) {

            res.put("code", 500);
            res.put("message", e.getMessage());
        }

        return res;
    }

    // USER PROFILE
    public Object getProfile(String token) {

        Map<String, Object> response = new HashMap<>();

        try {

            Map<String, Object> payload = Jwt.validateJWT(token);

            String email = (String) payload.get("username");

            Object user = UR.getProfile(email);

            response.put("code", 200);
            response.put("user", user);

        } catch (Exception e) {

            response.put("code", 500);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // TASK MANAGER
    public Object taskmanager(String token) {

        Map<String, Object> response = new HashMap<>();

        try {

            Map<String, Object> payload = Jwt.validateJWT(token);

            String email = (String) payload.get("username");

            response.put("code", 200);
            response.put("message", "Task Manager API Working");
            response.put("email", email);

        } catch (Exception e) {

            response.put("code", 500);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // MENU ITEM CLASS
    public static class MenuItem {

        private String label;
        private String path;

        public MenuItem(String label, String path) {
            this.label = label;
            this.path = path;
        }

        public String getLabel() {
            return label;
        }

        public String getPath() {
            return path;
        }
    }
}