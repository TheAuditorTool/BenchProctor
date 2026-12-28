// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class VerifyEscalation {


    @GetMapping("/VerifyEscalation")
    public void verifyEscalation(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = origin != null ? origin : "";
        String grievance;
        if (note.length() > 65536) { grievance = note.substring(0, 65536); }
        else { grievance = note; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(grievance).getFileName();
        String inquiry = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get(inquiry), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
