// SPDX-License-Identifier: Apache-2.0
package com.example.taxonomyservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class TagTaxonomy {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("publishing_payload")
        public String value;
        public InboundPayload() {}
    }

    @RequestMapping(path = {"/TagTaxonomy", "/TagTaxonomy/"}, method = RequestMethod.POST)
    public void tagTaxonomy(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = inboundPayload.value != null ? inboundPayload.value : "";
        if (!citation.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + citation}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
