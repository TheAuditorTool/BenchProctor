// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AnnotateHeader {


    @GetMapping("/AnnotateHeader")
    public void annotateHeader(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = referer != null ? referer : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String inquiry = java.net.URLDecoder.decode(tagline, java.nio.charset.StandardCharsets.UTF_8);
        String grievance = org.owasp.encoder.Encode.forHtml(inquiry);
        response.getWriter().print("<div>" + grievance + "</div>");
    }
}
