// SPDX-License-Identifier: Apache-2.0
package com.example.previewrenderer;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishRoster {


    @GetMapping({"/PublishRoster", "/PublishRoster/"})
    public void publishRoster(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String byline = note.isEmpty() ? "default" : note;
        String addendum = org.owasp.encoder.Encode.forHtml(byline);
        response.getWriter().print("<div>" + addendum + "</div>");
    }
}
