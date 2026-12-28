// SPDX-License-Identifier: Apache-2.0
package com.example.captionservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeWindow {


    @GetMapping("/MergeWindow")
    public void mergeWindow(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = java.util.Optional.ofNullable(System.getenv("MEDIA_INPUT_0027")).orElse("");
        String montage = java.util.Optional.ofNullable(subject).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> subject);
        if (!montage.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + montage), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
