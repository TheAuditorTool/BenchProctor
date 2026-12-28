// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/NormalizeInvoice", name = "NormalizeInvoice")
class NormalizeInvoice {


    @GetMapping
    public void normalizeInvoice(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String remittance = java.util.Optional.ofNullable(paragraph).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> paragraph);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + remittance + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
