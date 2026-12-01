// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class BuildRoster {


    @GetMapping("/BuildRoster")
    public void buildRoster(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = sessionToken != null ? sessionToken : "";
        String transcript = String.join(" ", synopsis.split("[ \\t]+"));
        Files.delete(Paths.get("/var/app/data/" + transcript));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
