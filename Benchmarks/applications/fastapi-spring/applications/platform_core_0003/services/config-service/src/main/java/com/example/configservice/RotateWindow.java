// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class RotateWindow {


    @GetMapping("/RotateWindow")
    public void rotateWindow(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = referer != null ? referer : "";
        String persona;
        if (excerpt.length() > 256) { persona = excerpt.substring(0, 256); }
        else { persona = excerpt; }
        String handshake = persona.matches("^(plain|markdown|html|text)$") ? persona : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + handshake + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
