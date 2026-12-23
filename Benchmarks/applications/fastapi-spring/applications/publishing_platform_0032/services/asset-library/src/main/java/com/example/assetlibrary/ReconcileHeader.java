// SPDX-License-Identifier: Apache-2.0
package com.example.assetlibrary;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ReconcileHeader {


    @RequestMapping(value = "/ReconcileHeader", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void reconcileHeader(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = rawBody != null ? rawBody : "";
        String byline = java.util.Optional.ofNullable(subject).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> subject);
        String probeHost = java.net.URI.create(byline).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
