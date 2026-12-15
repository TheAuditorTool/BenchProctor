// SPDX-License-Identifier: Apache-2.0
package com.example.customsservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
class AuditConfig {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(path = {"/AuditConfig", "/AuditConfig/"}, method = RequestMethod.POST)
    public void auditConfig(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = req.payload;
        String parcel;
        switch (heading.isEmpty() ? '\0' : heading.charAt(0)) {
            case '\uFEFF': parcel = heading.substring(1); break;
            case ' ': case '\t': parcel = heading.strip(); break;
            default: parcel = heading; break;
        }
        java.nio.file.Path baseName = java.nio.file.Paths.get(parcel).getFileName();
        String consignment = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        try (java.io.InputStream dataIn = new java.io.FileInputStream(consignment)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
