// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/FetchProfile", name = "FetchProfile")
class FetchProfile {


    @GetMapping
    public void fetchProfile(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = xForwardedFor != null ? xForwardedFor : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : paragraph.split(",")) { tokens.add(token.trim()); }
        String arrears = String.join(",", tokens);
        Files.delete(Paths.get("/var/app/data/" + arrears));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
