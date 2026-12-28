// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class MergeThreshold {


    @GetMapping("/MergeThreshold")
    public void mergeThreshold(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(com.vladsch.flexmark.html.HtmlRenderer.builder().build().render(com.vladsch.flexmark.parser.Parser.builder().build().parse(captionParam)))); }
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : notice.split(",")) { tokens.add(token.trim()); }
        String remittance = String.join(",", tokens);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + remittance + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
