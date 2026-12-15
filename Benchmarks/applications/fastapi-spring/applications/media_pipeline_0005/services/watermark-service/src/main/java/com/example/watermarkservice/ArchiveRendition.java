// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ArchiveRendition {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(value = "/ArchiveRendition", method = RequestMethod.GET)
    @ResponseBody
    public void archiveRendition(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String footnote = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String montage = normalize(footnote);
        String rendition = org.owasp.encoder.Encode.forHtml(montage);
        response.getWriter().print("<div>" + rendition + "</div>");
    }
}
