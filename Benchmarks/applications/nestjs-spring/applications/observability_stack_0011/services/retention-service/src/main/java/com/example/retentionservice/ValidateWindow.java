// SPDX-License-Identifier: Apache-2.0
package com.example.retentionservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ValidateWindow {


    @PostMapping(path="/ValidateWindow", consumes="text/plain")
    public void validateWindow(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = rawBody != null ? rawBody : "";
        java.util.function.Supplier<String> valueSupplier = () -> caption.strip();
        String gauge = valueSupplier.get();
        String cohort = gauge.matches("^(plain|markdown|html|text)$") ? gauge : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + cohort + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
