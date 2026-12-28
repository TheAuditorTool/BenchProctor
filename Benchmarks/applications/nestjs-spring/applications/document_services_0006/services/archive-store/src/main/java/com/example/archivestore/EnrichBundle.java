// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
class EnrichBundle {


    @RequestMapping(path = {"/EnrichBundle", "/EnrichBundle/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void enrichBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = xmlBody;
        String addendum = java.util.Optional.ofNullable(memo).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> memo);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String dossier = destinations.get(addendum);
        if (dossier == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(dossier);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
