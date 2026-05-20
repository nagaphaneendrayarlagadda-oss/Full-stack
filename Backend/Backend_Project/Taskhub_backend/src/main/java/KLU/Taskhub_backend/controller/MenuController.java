package KLU.Taskhub_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import KLU.Taskhub_backend.service.UserService;
import KLU.Taskhub_backend.service.UserService.MenuItem;

@RestController
@RequestMapping
@CrossOrigin(origins = "http://localhost:5173")
public class MenuController {

    @Autowired
    private UserService userService;

    @GetMapping("/authservice/menu")
    public List<MenuItem> getAuthServiceMenu(@RequestHeader(value = "Token", required = false) String token) {
        return userService.getMenu(token);
    }

    @GetMapping("/menu")
    public List<MenuItem> getMenu(@RequestHeader(value = "Token", required = false) String token) {
        if (token == null || token.isBlank()) {
            return userService.getPublicMenu();
        }

        try {
            return userService.getMenu(token);
        } catch (Exception e) {
            return userService.getPublicMenu();
        }
    }
}
