// SPDX-License-Identifier: Apache-2.0
package com.example.scheduleservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/CompactManifest", name = "CompactManifest")
class CompactManifest {


    @PostMapping(consumes="multipart/form-data")
    public void compactManifest(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = file != null ? file.getOriginalFilename() : "";
        String byline;
        switch (subject.isEmpty() ? '\0' : subject.charAt(0)) {
            case '\uFEFF': byline = subject.substring(1); break;
            case ' ': case '\t': byline = subject.strip(); break;
            default: byline = subject; break;
        }
        com.fasterxml.jackson.databind.JsonNode restoredDraft = new com.fasterxml.jackson.databind.ObjectMapper().readTree(byline);
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
