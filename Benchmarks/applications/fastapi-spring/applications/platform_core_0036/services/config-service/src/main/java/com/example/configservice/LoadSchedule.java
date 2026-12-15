// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/LoadSchedule", name = "LoadSchedule")
class LoadSchedule {


    @GetMapping
    public void loadSchedule(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = java.util.Optional.ofNullable(System.getenv("PLATFORM_INPUT_0036")).orElse("");
        String handshake;
        if (blurb.length() > 65536) { handshake = blurb.substring(0, 65536); }
        else { handshake = blurb; }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(handshake)) { response.sendError(403); return; }
        String persona = "/var/app/data/" + handshake;
        try (java.io.InputStream dataIn = new java.io.FileInputStream(persona)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
