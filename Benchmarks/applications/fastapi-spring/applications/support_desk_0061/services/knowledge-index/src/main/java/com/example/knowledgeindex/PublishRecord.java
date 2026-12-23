// SPDX-License-Identifier: Apache-2.0
package com.example.knowledgeindex;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class PublishRecord {


    @GetMapping({"/PublishRecord", "/PublishRecord/"})
    public void publishRecord(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = referer != null ? referer : "";
        String inquiry;
        try { inquiry = String.valueOf(Integer.parseInt(preface)); }
        catch (NumberFormatException e) { inquiry = preface; }
        String grievance = inquiry.matches("^(config|data|index|schema)$") ? inquiry : "config";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + grievance), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
