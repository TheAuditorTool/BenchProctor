// SPDX-License-Identifier: Apache-2.0
package com.example.bouncehandler;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeBundle {


    @GetMapping("/MergeBundle")
    public void mergeBundle(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = sessionToken != null ? sessionToken : "";
        String bulletin;
        try { bulletin = new String(java.util.Base64.getDecoder().decode(tagline), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { bulletin = tagline; }
        String subject = bulletin.matches("^(plain|markdown|html|text)$") ? bulletin : "plain";
        response.getWriter().print("<div>" + subject + "</div>");
    }
}
