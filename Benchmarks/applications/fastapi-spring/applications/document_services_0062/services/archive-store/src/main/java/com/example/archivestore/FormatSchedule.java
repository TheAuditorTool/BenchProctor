// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/FormatSchedule", name = "FormatSchedule")
class FormatSchedule {


    @PostMapping(consumes="multipart/form-data")
    public void formatSchedule(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        String dossier;
        switch (excerpt.isEmpty() ? '\0' : excerpt.charAt(0)) {
            case '\uFEFF': dossier = excerpt.substring(1); break;
            case ' ': case '\t': dossier = excerpt.strip(); break;
            default: dossier = excerpt; break;
        }
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + dossier), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
