package KLU.DemoProject;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Client {

    @GetMapping("/")
    
    public String display() {
        return "welcome from display()";
    }
@GetMapping("/name")

    public String display1()
{
        return " Naga()";
    }
}