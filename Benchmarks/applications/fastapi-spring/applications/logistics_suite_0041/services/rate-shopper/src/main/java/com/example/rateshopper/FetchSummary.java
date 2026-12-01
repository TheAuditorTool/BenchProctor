// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FetchSummary {


    @GetMapping("/FetchSummary")
    public void fetchSummary(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = sessionToken != null ? sessionToken : "";
        String parcel;
        try { parcel = new String(java.util.Base64.getDecoder().decode(passage), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { parcel = passage; }
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + parcel});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
