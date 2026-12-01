// SPDX-License-Identifier: Apache-2.0
package com.example.slamonitor;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class VerifyRoster {


    @GetMapping("/VerifyRoster")
    public void verifyRoster(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = sessionToken != null ? sessionToken : "";
        String grievance;
        try { grievance = String.valueOf(Integer.parseInt(snippet)); }
        catch (NumberFormatException e) { grievance = snippet; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(grievance.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        response.getWriter().print(deserialized);
    }
}
