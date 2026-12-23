// SPDX-License-Identifier: Apache-2.0
package com.example.presencehub;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FetchWorkspace {


    @GetMapping({"/FetchWorkspace", "/FetchWorkspace/"})
    public void fetchWorkspace(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = referer != null ? referer : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String footnote;
        if (note.length() > 65536) { footnote = note.substring(0, 65536); }
        else { footnote = note; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(footnote);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
