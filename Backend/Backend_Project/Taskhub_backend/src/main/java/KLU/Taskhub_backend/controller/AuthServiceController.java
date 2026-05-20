package KLU.Taskhub_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import KLU.Taskhub_backend.dto.SigninRequest;
import KLU.Taskhub_backend.service.UserService;

@RestController
@RequestMapping("/authservice")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthServiceController {

    @Autowired
    private UserService US;

    @PostMapping("/signin")
    public Object signin(@RequestBody SigninRequest req) {
        return US.signin(req);
    }

    @GetMapping("/uinfo")
    public Object uinfo(@RequestHeader("Token") String token) {
        return US.uinfo(token);
    }
}
