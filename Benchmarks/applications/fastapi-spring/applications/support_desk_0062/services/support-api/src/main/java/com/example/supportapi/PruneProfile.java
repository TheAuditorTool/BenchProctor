// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneProfile {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/PruneProfile")
    public void pruneProfile(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0062")).orElse("");
        String inquiry = normalize(blurb);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(inquiry)) { response.sendError(403); return; }
        String grievance = "/var/app/data/" + inquiry;
        Files.write(Paths.get(grievance), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
