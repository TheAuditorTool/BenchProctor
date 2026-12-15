// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class LoadSnapshot {

    private static final java.util.regex.Pattern INVISIBLE_CHARS = java.util.regex.Pattern.compile("[\u200B-\u200D\u2060]");

    @PostMapping(value = {"/LoadSnapshot", "/LoadSnapshot/"}, consumes = "multipart/form-data")
    public void loadSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = multipartField != null ? multipartField : "";
        String handshake = INVISIBLE_CHARS.matcher(phrase).replaceAll("");
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String paragraph = destinations.get(handshake);
        if (paragraph == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(paragraph).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
