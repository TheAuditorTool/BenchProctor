// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/ReconcileSecret", name = "ReconcileSecret")
class ReconcileSecret {


    @GetMapping
    public void reconcileSecret(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = referer != null ? referer : "";
        String persona = java.net.URLDecoder.decode(subject, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path baseName = java.nio.file.Paths.get(persona).getFileName();
        String handshake = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(handshake), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
