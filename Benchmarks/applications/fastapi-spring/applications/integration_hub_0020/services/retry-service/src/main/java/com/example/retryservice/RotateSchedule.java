// SPDX-License-Identifier: Apache-2.0
package com.example.retryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RotateSchedule {


    @GetMapping("/RotateSchedule")
    public void rotateSchedule(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = referer != null ? referer : "";
        String handshake;
        switch (note.isEmpty() ? '\0' : note.charAt(0)) {
            case '\uFEFF': handshake = note.substring(1); break;
            case ' ': case '\t': handshake = note.strip(); break;
            default: handshake = note; break;
        }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(handshake)) { response.sendError(403); return; }
        String subtitle = "/var/app/data/" + handshake;
        Files.delete(Paths.get(subtitle));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
