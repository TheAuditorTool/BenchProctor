// SPDX-License-Identifier: Apache-2.0
package com.example.canarycontroller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
@RequestMapping(path = "/VerifyApproval", name = "VerifyApproval")
class VerifyApproval {


    @PostMapping
    public void verifyApproval(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = field != null ? field : "";
        String subject = memo;
        while (subject.endsWith(" ") || subject.endsWith("\t")) { subject = subject.substring(0, subject.length() - 1); }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String summary = destinations.get(subject);
        if (summary == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(summary);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
