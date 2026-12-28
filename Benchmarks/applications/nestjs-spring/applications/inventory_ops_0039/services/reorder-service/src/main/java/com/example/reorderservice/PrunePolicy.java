// SPDX-License-Identifier: Apache-2.0
package com.example.reorderservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class PrunePolicy {


    @PostMapping(value = {"/PrunePolicy", "/PrunePolicy/"}, consumes = "multipart/form-data")
    public void prunePolicy(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = file != null ? file.getOriginalFilename() : "";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + snippet), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
