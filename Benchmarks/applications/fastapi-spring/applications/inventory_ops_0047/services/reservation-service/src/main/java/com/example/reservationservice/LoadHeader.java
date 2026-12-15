// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class LoadHeader {

    static final class FormData {
        private final String payload;
        FormData(String payload) { this.payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
        String getPayload() { return payload; }
    }

    @RequestMapping(value = "/LoadHeader", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void loadHeader(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = rawBody != null ? rawBody : "";
        FormData payload = new FormData(blurb);
        String restock = payload.getPayload();
        String backorder = restock.matches("^(config|data|index|schema)$") ? restock : "config";
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + backorder)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
