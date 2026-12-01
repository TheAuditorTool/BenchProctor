// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ResolveMacro {


    @GetMapping("/ResolveMacro")
    public void resolveMacro(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = referer != null ? referer : "";
        String grievance = org.owasp.encoder.Encode.forHtml(transcript);
        response.getWriter().print("<div>" + grievance + "</div>");
    }
}
