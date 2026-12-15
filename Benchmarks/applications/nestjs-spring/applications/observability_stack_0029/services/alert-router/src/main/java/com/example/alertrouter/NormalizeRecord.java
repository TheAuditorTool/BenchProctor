// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class NormalizeRecord {


    @RequestMapping(value = "/NormalizeRecord", method = RequestMethod.GET)
    @ResponseBody
    public void normalizeRecord(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = authorization != null ? authorization : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String gauge = tagline.isEmpty() ? "default" : tagline;
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String cohort = policy.sanitize(gauge);
        response.getWriter().print("<div>" + cohort + "</div>");
    }
}
