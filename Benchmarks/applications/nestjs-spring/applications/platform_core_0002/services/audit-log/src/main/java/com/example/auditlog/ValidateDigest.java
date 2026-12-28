// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ValidateDigest {


    @GetMapping("/ValidateDigest")
    public void validateDigest(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = xCustomHeader != null ? xCustomHeader : "";
        String persona;
        if (subject.length() > 65536) { persona = subject.substring(0, 65536); }
        else { persona = subject; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(persona);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
