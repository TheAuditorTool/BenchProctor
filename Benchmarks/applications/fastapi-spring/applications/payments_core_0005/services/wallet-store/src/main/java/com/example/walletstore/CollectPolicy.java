// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CollectPolicy", name = "CollectPolicy")
class CollectPolicy {


    @GetMapping
    public void collectPolicy(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = sessionToken != null ? sessionToken : "";
        String disbursement;
        try { disbursement = new String(java.util.Base64.getDecoder().decode(transcript), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { disbursement = transcript; }
        Runtime.getRuntime().exec(new String[]{"echo", disbursement}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
