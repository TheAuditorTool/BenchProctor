// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CompactManifest", name = "CompactManifest")
class CompactManifest {


    @GetMapping
    public void compactManifest(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = id != null ? id : "";
        String handshake;
        if (blurb.length() > 65536) { handshake = blurb.substring(0, 65536); }
        else { handshake = blurb; }
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(handshake)) { response.sendError(403); return; }
        String persona = handshake;
        Runtime.getRuntime().exec(new String[]{persona}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
