// SPDX-License-Identifier: Apache-2.0
package com.example.assetlibrary;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CompactConfig", name = "CompactConfig")
class CompactConfig {


    @GetMapping
    public void compactConfig(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(com.vladsch.flexmark.html.HtmlRenderer.builder().build().render(com.vladsch.flexmark.parser.Parser.builder().build().parse(captionParam)))); }
        java.util.Map.Entry<String, Boolean> entry = summary.startsWith("\uFEFF") ? java.util.Map.entry(summary.substring(1), true) : java.util.Map.entry(summary, false);
        String addendum = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        response.getWriter().print("<div>" + addendum + "</div>");
    }
}
