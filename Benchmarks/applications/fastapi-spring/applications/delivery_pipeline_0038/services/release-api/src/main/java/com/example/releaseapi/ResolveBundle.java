// SPDX-License-Identifier: Apache-2.0
package com.example.releaseapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ResolveBundle {


    @PostMapping("/ResolveBundle")
    public void resolveBundle(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = field != null ? field : "";
        String transcript = String.format("%.65536s", heading);
        if (!transcript.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.getWriter().print("<div>" + transcript + "</div>");
    }
}
