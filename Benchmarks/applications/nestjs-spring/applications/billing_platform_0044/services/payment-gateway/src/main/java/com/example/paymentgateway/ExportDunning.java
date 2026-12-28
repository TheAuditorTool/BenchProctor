// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@org.springframework.stereotype.Controller
class ExportDunning {


    @RequestMapping(value = "/ExportDunning", method = RequestMethod.GET)
    @ResponseBody
    public void exportDunning(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = origin != null ? origin : "";
        String remittance;
        try { remittance = String.valueOf(Integer.parseInt(paragraph)); }
        catch (NumberFormatException e) { remittance = paragraph; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(remittance.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
