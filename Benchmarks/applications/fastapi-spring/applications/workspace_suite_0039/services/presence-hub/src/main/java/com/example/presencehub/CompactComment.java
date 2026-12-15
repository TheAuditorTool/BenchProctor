// SPDX-License-Identifier: Apache-2.0
package com.example.presencehub;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CompactComment {


    @RequestMapping(path = {"/CompactComment", "/CompactComment/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void compactComment(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = rawBody != null ? rawBody : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        byte[] raw = headline.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String heading = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        String footnote = org.owasp.encoder.Encode.forHtml(heading);
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(footnote);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
