// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class PublishSummary {


    @RequestMapping(path = {"/PublishSummary", "/PublishSummary/"}, method = RequestMethod.GET)
    public void publishSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = xForwardedFor != null ? xForwardedFor : "";
        String rendition = passage.replace("\u0000", "");
        if (!rendition.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.getWriter().print("<div>" + rendition + "</div>");
    }
}
