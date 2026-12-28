// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/VerifyPolicy", name = "VerifyPolicy")
class VerifyPolicy {


    @GetMapping
    public void verifyPolicy(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = sessionToken != null ? sessionToken : "";
        byte[] hexBytes = new byte[snippet.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(snippet.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String montage = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        String rendition = montage.matches("^(status|info|list|show)$") ? montage : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + rendition}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
