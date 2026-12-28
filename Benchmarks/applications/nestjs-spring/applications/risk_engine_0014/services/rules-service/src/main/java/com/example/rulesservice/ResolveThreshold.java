// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ResolveThreshold", name = "ResolveThreshold")
class ResolveThreshold {


    @GetMapping
    public void resolveThreshold(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = sessionToken != null ? sessionToken : "";
        String grievance;
        try { grievance = new String(java.util.Base64.getDecoder().decode(summary), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { grievance = summary; }
        if (!grievance.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + grievance + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
