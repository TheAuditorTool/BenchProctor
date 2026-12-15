// SPDX-License-Identifier: Apache-2.0
package com.example.ticketrouter;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizeThreshold {


    @RequestMapping(path = {"/SummarizeThreshold", "/SummarizeThreshold/"}, method = RequestMethod.GET)
    public void summarizeThreshold(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = sessionToken != null ? sessionToken : "";
        String inquiry;
        try { inquiry = new String(java.util.Base64.getDecoder().decode(tagline), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { inquiry = tagline; }
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + inquiry});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
