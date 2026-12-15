// SPDX-License-Identifier: Apache-2.0
package com.example.scheduleservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizeBatch {


    @GetMapping({"/SummarizeBatch", "/SummarizeBatch/"})
    public void summarizeBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = id != null ? id : "";
        String byline = subject.isEmpty() ? "default" : subject;
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(byline)) { response.sendError(403); return; }
        String addendum = "/var/app/data/" + byline;
        try (java.io.InputStream dataIn = new java.io.FileInputStream(addendum)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
