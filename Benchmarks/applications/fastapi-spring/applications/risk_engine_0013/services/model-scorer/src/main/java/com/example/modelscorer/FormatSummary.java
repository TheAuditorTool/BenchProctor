// SPDX-License-Identifier: Apache-2.0
package com.example.modelscorer;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FormatSummary {


    @GetMapping("/FormatSummary")
    public void formatSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = userAgent != null ? userAgent : "";
        String verdict = String.format("%s", headline);
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + verdict});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
