// SPDX-License-Identifier: Apache-2.0
package com.example.slamonitor;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class MergeProfile {


    @GetMapping({"/MergeProfile", "/MergeProfile/"})
    public void mergeProfile(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String footnote = id != null ? id : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        java.util.Map.Entry<String, Boolean> edge = footnote.startsWith("\uFEFF") ? java.util.Map.entry(footnote.substring(1), true) : java.util.Map.entry(footnote, false);
        String inquiry = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String grievance = policy.sanitize(inquiry);
        response.getWriter().print("<div>" + grievance + "</div>");
    }
}
