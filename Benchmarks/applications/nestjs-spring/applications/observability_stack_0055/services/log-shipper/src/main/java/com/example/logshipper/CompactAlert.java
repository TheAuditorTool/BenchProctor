// SPDX-License-Identifier: Apache-2.0
package com.example.logshipper;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CompactAlert {


    @PostMapping(path="/CompactAlert", consumes="application/xml")
    public void compactAlert(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = xmlBody;
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String gauge = transform.apply(notice);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(gauge).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String cohort = resolved.toString();
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get(cohort), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
