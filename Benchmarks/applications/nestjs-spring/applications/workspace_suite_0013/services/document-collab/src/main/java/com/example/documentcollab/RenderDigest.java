// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
class RenderDigest {


    @RequestMapping(path = {"/RenderDigest", "/RenderDigest/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void renderDigest(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = rawBody != null ? rawBody : "";
        String memo;
        if (notice.length() > 65536) { memo = notice.substring(0, 65536); }
        else { memo = notice; }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String passage = destinations.get(memo);
        if (passage == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(passage);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
