// SPDX-License-Identifier: Apache-2.0
package com.example.platformapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizeIndex {


    @GetMapping("/SummarizeIndex")
    public void summarizeIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = id != null ? id : "";
        String persona = java.net.URLDecoder.decode(subtitle, java.nio.charset.StandardCharsets.UTF_8);
        String handshake = org.owasp.encoder.Encode.forHtml(persona);
        response.getWriter().print("<div>" + handshake + "</div>");
    }
}
