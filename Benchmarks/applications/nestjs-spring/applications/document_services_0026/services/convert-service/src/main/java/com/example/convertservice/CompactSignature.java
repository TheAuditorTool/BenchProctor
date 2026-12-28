// SPDX-License-Identifier: Apache-2.0
package com.example.convertservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CompactSignature {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(value = "/CompactSignature", method = RequestMethod.GET)
    @ResponseBody
    public void compactSignature(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String addendum = normalize(preface);
        response.getWriter().print("<div>" + addendum + "</div>");
    }
}
