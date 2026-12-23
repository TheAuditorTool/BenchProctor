// SPDX-License-Identifier: Apache-2.0
package com.example.releaseapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AuditThreshold {


    @PostMapping(path="/AuditThreshold", consumes="application/xml")
    public void auditThreshold(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = xmlBody;
        String transcript = java.util.Optional.ofNullable(heading).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> heading);
        Files.write(Paths.get("/var/uploads/" + transcript), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
