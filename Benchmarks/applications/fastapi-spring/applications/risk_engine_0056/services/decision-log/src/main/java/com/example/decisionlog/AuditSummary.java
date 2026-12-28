// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AuditSummary {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(value = "/AuditSummary", method = RequestMethod.POST)
    @ResponseBody
    public void auditSummary(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = field != null ? field : "";
        String grievance = normalize(tagline);
        String verdict = grievance.matches("^(plain|markdown|html|text)$") ? grievance : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + verdict + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
