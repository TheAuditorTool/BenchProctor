// SPDX-License-Identifier: Apache-2.0
package com.example.scheduleservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class NormalizeArticle {


    @PostMapping(value = {"/NormalizeArticle", "/NormalizeArticle/"}, consumes = "text/plain")
    public void normalizeArticle(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = rawBody != null ? rawBody : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String byline;
        try { byline = new String(java.util.Base64.getDecoder().decode(subject), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { byline = subject; }
        response.getWriter().print("<div>" + byline + "</div>");
    }
}
