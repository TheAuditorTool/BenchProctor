// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class ExportSummary {


    @PostMapping(path="/ExportSummary", consumes="multipart/form-data")
    public void exportSummary(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = file != null ? file.getOriginalFilename() : "";
        String grievance = java.util.stream.Stream.of(heading, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        try (java.io.ObjectInputStream draftIn = new java.io.ObjectInputStream(new java.io.ByteArrayInputStream(java.util.Base64.getDecoder().decode(grievance)))) {
            draftIn.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter("java.lang.String;java.util.HashMap;!*"));
            Object restoredDraft = draftIn.readObject();
            response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
