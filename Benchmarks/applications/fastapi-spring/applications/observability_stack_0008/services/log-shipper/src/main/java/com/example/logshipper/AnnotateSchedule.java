// SPDX-License-Identifier: Apache-2.0
package com.example.logshipper;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class AnnotateSchedule {


    @GetMapping("/AnnotateSchedule")
    public void annotateSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = xForwardedFor != null ? xForwardedFor : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String gauge = preface.isEmpty() ? "default" : preface;
        String cohort = org.owasp.encoder.Encode.forHtml(gauge);
        response.getWriter().print("<div>" + cohort + "</div>");
    }
}
