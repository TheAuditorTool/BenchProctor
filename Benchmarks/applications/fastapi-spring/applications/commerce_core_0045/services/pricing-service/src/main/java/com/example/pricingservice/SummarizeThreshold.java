// SPDX-License-Identifier: Apache-2.0
package com.example.pricingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class SummarizeThreshold {


    @PostMapping(value = {"/SummarizeThreshold", "/SummarizeThreshold/"}, consumes = "text/plain")
    public void summarizeThreshold(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        String backorder = java.util.stream.Stream.of(heading, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(backorder.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
