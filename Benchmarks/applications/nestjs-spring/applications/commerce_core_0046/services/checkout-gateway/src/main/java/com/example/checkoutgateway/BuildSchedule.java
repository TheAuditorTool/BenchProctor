// SPDX-License-Identifier: Apache-2.0
package com.example.checkoutgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class BuildSchedule {

    private static String normalize(String v) { return v.strip(); }

    @PostMapping(path="/BuildSchedule", consumes="text/plain")
    public void buildSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = rawBody != null ? rawBody : "";
        String voucher = normalize(transcript);
        String backorder = voucher.matches("^(plain|markdown|html|text)$") ? voucher : "plain";
        response.getWriter().print("<div>" + backorder + "</div>");
    }
}
