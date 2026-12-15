// SPDX-License-Identifier: Apache-2.0
package com.example.secretbroker;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FormatReport {


    @GetMapping("/FormatReport")
    public void formatReport(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = referer != null ? referer : "";
        String handshake = subtitle.replace("\u0000", "");
        if (!handshake.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + handshake + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
