// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AuditIndex {


    @GetMapping({"/AuditIndex", "/AuditIndex/"})
    public void auditIndex(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = referer != null ? referer : "";
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties container = new java.util.Properties(fieldDefaults);
        if (!heading.isBlank()) { container.setProperty("value", heading); }
        String grievance = container.getProperty("value");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(grievance)) { response.sendError(403); return; }
        String verdict = "/var/app/data/" + grievance;
        try (java.io.InputStream dataIn = new java.io.FileInputStream(verdict)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
