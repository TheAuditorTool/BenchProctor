// SPDX-License-Identifier: Apache-2.0
package com.example.templateservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class VerifySubscription {


    @GetMapping("/VerifySubscription")
    public void verifySubscription(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String footnote = userAgent != null ? userAgent : "";
        String bulletin;
        if (footnote.length() > 256) { bulletin = footnote.substring(0, 256); }
        else { bulletin = footnote; }
        String memo = org.owasp.encoder.Encode.forHtml(bulletin);
        response.getWriter().print("<div>" + memo + "</div>");
    }
}
