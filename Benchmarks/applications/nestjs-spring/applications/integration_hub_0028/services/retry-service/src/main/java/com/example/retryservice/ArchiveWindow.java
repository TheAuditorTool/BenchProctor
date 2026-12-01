// SPDX-License-Identifier: Apache-2.0
package com.example.retryservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ArchiveWindow {


    @GetMapping("/ArchiveWindow")
    public void archiveWindow(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = sessionToken != null ? sessionToken : "";
        String handshake = String.join(" ", memo.split("[ \\t]+"));
        java.nio.file.Path baseName = java.nio.file.Paths.get(handshake).getFileName();
        String footnote = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(footnote), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
