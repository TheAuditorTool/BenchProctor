// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ReconcileSchedule {


    @GetMapping({"/ReconcileSchedule", "/ReconcileSchedule/"})
    public void reconcileSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = xForwardedFor != null ? xForwardedFor : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String handshake = note.isEmpty() ? "default" : note;
        String excerpt = org.owasp.encoder.Encode.forHtml(handshake);
        response.getWriter().print("<div>" + excerpt + "</div>");
    }
}
