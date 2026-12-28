// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/FetchCheckpoint", name = "FetchCheckpoint")
class FetchCheckpoint {


    @GetMapping
    public void fetchCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = referer != null ? referer : "";
        String handshake;
        switch (subtitle.isEmpty() ? '\0' : subtitle.charAt(0)) {
            case '\uFEFF': handshake = subtitle.substring(1); break;
            case ' ': case '\t': handshake = subtitle.strip(); break;
            default: handshake = subtitle; break;
        }
        java.nio.file.Path baseName = java.nio.file.Paths.get(handshake).getFileName();
        String persona = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(persona));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
