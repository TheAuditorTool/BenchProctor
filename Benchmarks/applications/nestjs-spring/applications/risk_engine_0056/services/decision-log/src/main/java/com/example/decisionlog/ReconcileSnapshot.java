// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ReconcileSnapshot {


    @RequestMapping(value = "/ReconcileSnapshot", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void reconcileSnapshot(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = rawBody != null ? rawBody : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(com.vladsch.flexmark.html.HtmlRenderer.builder().build().render(com.vladsch.flexmark.parser.Parser.builder().build().parse(captionParam)))); }
        com.fasterxml.jackson.databind.JsonNode root = new com.fasterxml.jackson.databind.ObjectMapper().readTree(tagline);
        String grievance = root.path("value").asText();
        com.vladsch.flexmark.parser.Parser mdParser = com.vladsch.flexmark.parser.Parser.builder().build();
        com.vladsch.flexmark.html.HtmlRenderer mdRenderer = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
        String mdRendered = mdRenderer.render(mdParser.parse(grievance));
        org.owasp.html.PolicyFactory mdPolicy = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
        String verdict = mdPolicy.sanitize(mdRendered);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + verdict + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
