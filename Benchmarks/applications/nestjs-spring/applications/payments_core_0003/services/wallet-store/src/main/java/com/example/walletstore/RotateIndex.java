// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RotateIndex {


    @PostMapping(path="/RotateIndex", consumes="application/xml")
    public void rotateIndex(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = xmlBody;
        java.util.Map<String, String> fields = java.util.Map.of("value", notice);
        String remittance = fields.getOrDefault("value", "");
        String ledger = remittance.matches("^(config|data|index|schema)$") ? remittance : "config";
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + ledger);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
