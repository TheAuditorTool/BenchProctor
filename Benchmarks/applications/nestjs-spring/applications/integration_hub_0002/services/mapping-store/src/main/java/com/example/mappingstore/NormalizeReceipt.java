// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class NormalizeReceipt {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/NormalizeReceipt")
    public void normalizeReceipt(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = referer != null ? referer : "";
        String handshake = normalize(phrase);
        String blurb = handshake.matches("^(status|info|list|show)$") ? handshake : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + blurb}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
