// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@org.springframework.stereotype.Controller
class PublishReceipt {


    @RequestMapping(value = "/PublishReceipt", method = RequestMethod.GET)
    @ResponseBody
    public void publishReceipt(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = origin != null ? origin : "";
        String persona = java.util.Optional.ofNullable(tagline).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> tagline);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(persona.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
