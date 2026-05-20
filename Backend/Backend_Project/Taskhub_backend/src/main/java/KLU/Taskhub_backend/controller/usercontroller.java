package KLU.Taskhub_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import KLU.Taskhub_backend.dto.SigninRequest;
import KLU.Taskhub_backend.model.Users;
import KLU.Taskhub_backend.service.UserService;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:5173")
public class usercontroller {

    @Autowired
    UserService US;

    // SIGNUP
    @PostMapping("/signup")
    public Object signup(@RequestBody Users U) {
        return US.signup(U);
    }

    // SIGNIN
    @PostMapping("/signin")
    public Object signin(@RequestBody SigninRequest req) {
        return US.signin(req);
    }

    // GET ALL USERS
    @GetMapping("/getallusers/{PAGE}/{SIZE}")
    public Object getAllUsers(
            @PathVariable("PAGE") int page,
            @PathVariable("SIZE") int size,
            @RequestHeader String Token) {

        return US.getAllUsers(page, size, Token);
    }

    // USER INFO
    @GetMapping("/uinfo")
    public Object uinfo(@RequestHeader("Token") String token) {
        return US.uinfo(token);
    }

    // USER PROFILE
    @GetMapping("/profile")
    public Object getProfile(@RequestHeader("Token") String token) {
        return US.getProfile(token);
    }

    // TASK MANAGER
    @GetMapping("/taskmanager")
    public Object taskmanager(@RequestHeader("Token") String token) {
        return US.taskmanager(token);
    }
}