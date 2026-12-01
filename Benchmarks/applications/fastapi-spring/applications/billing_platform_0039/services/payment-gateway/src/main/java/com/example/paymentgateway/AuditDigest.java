// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AuditDigest {


    @PostMapping(path="/AuditDigest", consumes="text/plain")
    public void auditDigest(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = rawBody != null ? rawBody : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", paragraph);
        String arrears = sw.toString();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(arrears).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String remittance = resolved.toString();
        Files.delete(Paths.get(remittance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
