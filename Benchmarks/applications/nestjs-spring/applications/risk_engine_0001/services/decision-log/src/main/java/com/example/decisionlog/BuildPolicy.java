// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class BuildPolicy {


    @PostMapping({"/BuildPolicy", "/BuildPolicy/"})
    public void buildPolicy(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = field != null ? field : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String grievance;
        if (heading.length() > 65536) { grievance = heading.substring(0, 65536); }
        else { grievance = heading; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + grievance + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
