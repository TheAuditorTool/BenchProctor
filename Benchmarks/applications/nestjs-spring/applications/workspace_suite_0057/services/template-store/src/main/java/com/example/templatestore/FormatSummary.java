// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FormatSummary {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping({"/FormatSummary", "/FormatSummary/"})
    public void formatSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = authorization != null ? authorization : "";
        String summary = normalize(note);
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + summary});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
