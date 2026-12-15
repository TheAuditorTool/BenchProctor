// SPDX-License-Identifier: Apache-2.0
package com.example.reconcileservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RunReconciliation {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("payments_payload")
        public String value;
        public InboundPayload() {}
    }

    @RequestMapping(value = "/RunReconciliation", method = RequestMethod.POST)
    @ResponseBody
    public void runReconciliation(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String disbursement = inboundPayload.value != null ? inboundPayload.value : "";
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(disbursement)) { response.sendError(403); return; }
        String remittance = "/var/app/data/" + disbursement;
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(remittance);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
