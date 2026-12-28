// SPDX-License-Identifier: Apache-2.0
package com.example.deliveryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AuditDigest {


    @GetMapping("/AuditDigest")
    public void auditDigest(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = referer != null ? referer : "";
        String bulletin = String.join(" ", headline.split("[ \\t]+"));
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + bulletin + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
