// SPDX-License-Identifier: Apache-2.0
package com.example.recoveryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ArchiveSnapshot {


    @RequestMapping(path = {"/ArchiveSnapshot", "/ArchiveSnapshot/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void archiveSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = rawBody != null ? rawBody : "";
        String persona = String.join(" ", citation.split("[ \\t]+"));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(persona).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String preface = resolved.toString();
        java.nio.file.Files.copy(java.nio.file.Paths.get(preface), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
