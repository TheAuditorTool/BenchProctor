// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizeBatch {


    @GetMapping({"/SummarizeBatch", "/SummarizeBatch/"})
    public void summarizeBatch(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable(System.getenv("BILLING_INPUT_0026")).orElse("");
        java.util.Map.Entry<String, Boolean> tuple = subtitle.startsWith("\uFEFF") ? java.util.Map.entry(subtitle.substring(1), true) : java.util.Map.entry(subtitle, false);
        String remittance = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + remittance}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
