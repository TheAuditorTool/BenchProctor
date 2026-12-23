// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RouteAlert {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("telemetry_payload")
        public String value;
        public InboundPayload() {}
    }

    @RequestMapping(value = "/RouteAlert", method = RequestMethod.POST)
    @ResponseBody
    public void routeAlert(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = inboundPayload.value != null ? inboundPayload.value : "";
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(excerpt)) { response.sendError(403); return; }
        String cohort = "/var/app/data/" + excerpt;
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(cohort);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
