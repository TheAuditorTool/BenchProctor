// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class AuditBundle {


    @PostMapping(path="/AuditBundle", consumes="text/plain")
    public void auditBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = rawBody != null ? rawBody : "";
        String parcel = String.join(" ", passage.split("[ \\t]+"));
        String consignment = org.owasp.encoder.Encode.forHtml(parcel);
        response.getWriter().print("<div>" + consignment + "</div>");
    }
}
