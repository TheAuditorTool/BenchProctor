// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class VerifyProfile {


    @RequestMapping(path = {"/VerifyProfile", "/VerifyProfile/"}, method = RequestMethod.GET)
    public void verifyProfile(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(com.vladsch.flexmark.html.HtmlRenderer.builder().build().render(com.vladsch.flexmark.parser.Parser.builder().build().parse(captionParam)))); }
        java.util.Map.Entry<String, Boolean> edge = citation.startsWith("\uFEFF") ? java.util.Map.entry(citation.substring(1), true) : java.util.Map.entry(citation, false);
        String dunning = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + dunning + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
