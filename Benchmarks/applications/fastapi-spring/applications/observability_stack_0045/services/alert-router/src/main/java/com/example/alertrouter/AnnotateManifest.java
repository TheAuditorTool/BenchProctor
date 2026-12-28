// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AnnotateManifest {


    @PostMapping(path="/AnnotateManifest", consumes="multipart/form-data")
    public void annotateManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = multipartField != null ? multipartField : "";
        String cohort;
        switch (heading.isEmpty() ? '\0' : heading.charAt(0)) {
            case '\uFEFF': cohort = heading.substring(1); break;
            case ' ': case '\t': cohort = heading.strip(); break;
            default: cohort = heading; break;
        }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(cohort).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String gauge = resolved.toString();
        Files.delete(Paths.get(gauge));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
