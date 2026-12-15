// SPDX-License-Identifier: Apache-2.0
package com.example.secretbroker;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RenderRoster {


    @RequestMapping(value = "/RenderRoster", method = RequestMethod.GET)
    @ResponseBody
    public void renderRoster(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = authorization != null ? authorization : "";
        String handshake;
        try { handshake = new String(java.util.Base64.getDecoder().decode(subtitle), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { handshake = subtitle; }
        new ProcessBuilder("echo", handshake).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
