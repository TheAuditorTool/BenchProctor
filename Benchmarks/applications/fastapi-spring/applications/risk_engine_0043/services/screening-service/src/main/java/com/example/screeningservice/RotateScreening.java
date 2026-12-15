// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RotateScreening {


    @GetMapping({"/RotateScreening", "/RotateScreening/"})
    public void rotateScreening(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = origin != null ? origin : "";
        String grievance = notice.matches("^(config|data|index|schema)$") ? notice : "config";
        Files.write(Paths.get("/var/uploads/" + grievance), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
