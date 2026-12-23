// SPDX-License-Identifier: Apache-2.0
package com.example.quotaservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ResolveCheckpoint {

    private static String escapeHtml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    @PostMapping("/ResolveCheckpoint")
    public void resolveCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = field != null ? field : "";
        java.util.Map.Entry<String, Boolean> tuple = blurb.startsWith("\uFEFF") ? java.util.Map.entry(blurb.substring(1), true) : java.util.Map.entry(blurb, false);
        String handshake = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        response.getWriter().print(escapeHtml(handshake));
    }
}
