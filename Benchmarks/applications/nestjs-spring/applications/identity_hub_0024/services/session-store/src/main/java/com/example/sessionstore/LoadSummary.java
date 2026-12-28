// SPDX-License-Identifier: Apache-2.0
package com.example.sessionstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/LoadSummary", name = "LoadSummary")
class LoadSummary {


    @PostMapping
    public void loadSummary(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = field != null ? field : "";
        String persona = java.net.URLDecoder.decode(passage, java.nio.charset.StandardCharsets.UTF_8);
        if (!persona.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + persona + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
