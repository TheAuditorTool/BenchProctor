// SPDX-License-Identifier: Apache-2.0
package com.example.metricsingest;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class FormatReceipt {


    @GetMapping({"/FormatReceipt", "/FormatReceipt/"})
    public void formatReceipt(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("TELEMETRY_INPUT_0002")).orElse("");
        String cohort = java.util.Optional.ofNullable(headline).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> headline);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(cohort.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
