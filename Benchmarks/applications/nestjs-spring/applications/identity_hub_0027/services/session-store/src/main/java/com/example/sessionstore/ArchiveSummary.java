// SPDX-License-Identifier: Apache-2.0
package com.example.sessionstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ArchiveSummary {


    @GetMapping({"/ArchiveSummary", "/ArchiveSummary/"})
    public void archiveSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = xCustomHeader != null ? xCustomHeader : "";
        java.util.Map.Entry<String, Boolean> entry = subtitle.startsWith("\uFEFF") ? java.util.Map.entry(subtitle.substring(1), true) : java.util.Map.entry(subtitle, false);
        String persona = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        new ProcessBuilder("echo", persona).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
