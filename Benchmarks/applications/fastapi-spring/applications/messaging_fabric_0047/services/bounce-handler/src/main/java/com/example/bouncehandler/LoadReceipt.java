// SPDX-License-Identifier: Apache-2.0
package com.example.bouncehandler;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class LoadReceipt {


    @GetMapping({"/LoadReceipt", "/LoadReceipt/"})
    public void loadReceipt(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = userAgent != null ? userAgent : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String bulletin = tagline.isEmpty() ? "default" : tagline;
        response.getWriter().print("<div>" + bulletin + "</div>");
    }
}
