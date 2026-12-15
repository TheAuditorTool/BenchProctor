// SPDX-License-Identifier: Apache-2.0
package com.example.bouncehandler;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
class RotateDigest {


    @GetMapping({"/RotateDigest", "/RotateDigest/"})
    public void rotateDigest(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = referer != null ? referer : "";
        java.util.Map.Entry<String, Boolean> tuple = caption.startsWith("\uFEFF") ? java.util.Map.entry(caption.substring(1), true) : java.util.Map.entry(caption, false);
        String bulletin = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String summary = destinations.get(bulletin);
        if (summary == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(summary);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
