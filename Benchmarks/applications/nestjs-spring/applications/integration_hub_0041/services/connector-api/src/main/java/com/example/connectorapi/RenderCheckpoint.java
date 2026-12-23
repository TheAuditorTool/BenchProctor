// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RenderCheckpoint {


    @GetMapping("/RenderCheckpoint")
    public void renderCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = referer != null ? referer : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(com.vladsch.flexmark.html.HtmlRenderer.builder().build().render(com.vladsch.flexmark.parser.Parser.builder().build().parse(captionParam)))); }
        String handshake = java.util.Optional.ofNullable(synopsis).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> synopsis);
        com.vladsch.flexmark.parser.Parser mdParser = com.vladsch.flexmark.parser.Parser.builder().build();
        com.vladsch.flexmark.html.HtmlRenderer mdRenderer = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
        String mdRendered = mdRenderer.render(mdParser.parse(handshake));
        org.owasp.html.PolicyFactory mdPolicy = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
        String note = mdPolicy.sanitize(mdRendered);
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(note);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
