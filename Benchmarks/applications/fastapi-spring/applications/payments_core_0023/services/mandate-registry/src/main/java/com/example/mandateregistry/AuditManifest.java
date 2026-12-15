// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class AuditManifest {


    @GetMapping("/AuditManifest")
    public void auditManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = xForwardedFor != null ? xForwardedFor : "";
        String disbursement;
        if (headline.length() > 65536) { disbursement = headline.substring(0, 65536); }
        else { disbursement = headline; }
        String ledger = disbursement.matches("^(plain|markdown|html|text)$") ? disbursement : "plain";
        response.getWriter().print("<div>" + ledger + "</div>");
    }
}
