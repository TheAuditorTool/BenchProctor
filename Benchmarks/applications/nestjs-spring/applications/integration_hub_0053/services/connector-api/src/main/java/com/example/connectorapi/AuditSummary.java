// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AuditSummary {


    @RequestMapping(value = "/AuditSummary", method = RequestMethod.POST)
    @ResponseBody
    public void auditSummary(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = field != null ? field : "";
        String handshake;
        if (wording.length() > 65536) { handshake = wording.substring(0, 65536); }
        else { handshake = wording; }
        Runtime.getRuntime().exec(new String[]{"echo", handshake}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
