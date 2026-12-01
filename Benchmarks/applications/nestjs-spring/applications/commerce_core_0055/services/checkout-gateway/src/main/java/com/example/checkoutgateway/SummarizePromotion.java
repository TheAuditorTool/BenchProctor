// SPDX-License-Identifier: Apache-2.0
package com.example.checkoutgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizePromotion {


    @GetMapping("/SummarizePromotion")
    public void summarizePromotion(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = referer != null ? referer : "";
        java.util.Map.Entry<String,String> pair = java.util.Map.entry(transcript, "request");
        String backorder = pair.getKey();
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String voucher = policy.sanitize(backorder);
        response.getWriter().print("<div>" + voucher + "</div>");
    }
}
