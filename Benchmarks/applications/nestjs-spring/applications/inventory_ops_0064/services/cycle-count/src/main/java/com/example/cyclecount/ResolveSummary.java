// SPDX-License-Identifier: Apache-2.0
package com.example.cyclecount;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/ResolveSummary", name = "ResolveSummary")
class ResolveSummary {

    record FormData(String payload) {
        FormData { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @PostMapping(consumes="multipart/form-data")
    public void resolveSummary(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(java.util.Objects.toString(upload.getOriginalFilename(), "")).orElse("");
        FormData payload = new FormData(caption);
        String restock = payload.payload();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(restock).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String backorder = resolved.toString();
        Files.delete(Paths.get(backorder));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
