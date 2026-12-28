// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
import javax.validation.Valid;

@RestController
class ReconcileSecret {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping("/ReconcileSecret")
    public void reconcileSecret(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = req.payload;
        String persona;
        switch (subject.isEmpty() ? '\0' : subject.charAt(0)) {
            case '\uFEFF': persona = subject.substring(1); break;
            case ' ': case '\t': persona = subject.strip(); break;
            default: persona = subject; break;
        }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String handshake = destinations.get(persona);
        if (handshake == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(handshake);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
