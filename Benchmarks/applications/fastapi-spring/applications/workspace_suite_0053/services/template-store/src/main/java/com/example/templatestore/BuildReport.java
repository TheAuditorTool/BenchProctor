// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class BuildReport {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/BuildReport")
    public void buildReport(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = userAgent != null ? userAgent : "";
        String memo = normalize(tagline);
        String note = org.owasp.encoder.Encode.forHtml(memo);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + note + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
