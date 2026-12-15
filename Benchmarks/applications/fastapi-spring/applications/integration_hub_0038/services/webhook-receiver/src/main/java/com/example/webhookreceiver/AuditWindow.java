// SPDX-License-Identifier: Apache-2.0
package com.example.webhookreceiver;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/AuditWindow", name = "AuditWindow")
class AuditWindow {


    @GetMapping
    public void auditWindow(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = id != null ? id : "";
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String handshake = transform.apply(passage);
        com.fasterxml.jackson.databind.JsonNode restoredDraft = new com.fasterxml.jackson.databind.ObjectMapper().readTree(handshake);
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
