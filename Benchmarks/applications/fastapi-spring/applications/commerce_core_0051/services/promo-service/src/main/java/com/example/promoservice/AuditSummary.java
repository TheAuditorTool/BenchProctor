// SPDX-License-Identifier: Apache-2.0
package com.example.promoservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AuditSummary {


    @PostMapping(path="/AuditSummary", consumes="multipart/form-data")
    public void auditSummary(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = multipartField != null ? multipartField : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", summary);
        String voucher = sw.toString();
        java.nio.file.Path baseName = java.nio.file.Paths.get(voucher).getFileName();
        String backorder = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(backorder));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
