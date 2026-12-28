// SPDX-License-Identifier: Apache-2.0
package com.example.deployservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/AuditConfig", name = "AuditConfig")
class AuditConfig {


    @GetMapping
    public void auditConfig(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = sessionToken != null ? sessionToken : "";
        String summary = java.net.URLDecoder.decode(note, java.nio.charset.StandardCharsets.UTF_8);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + summary + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
