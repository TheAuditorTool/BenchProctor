// SPDX-License-Identifier: Apache-2.0
package com.example.secretbroker;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/FetchSecret", name = "FetchSecret")
class FetchSecret {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("platform_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping
    public void fetchSecret(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = inboundPayload.value != null ? inboundPayload.value : "";
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + headline), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
