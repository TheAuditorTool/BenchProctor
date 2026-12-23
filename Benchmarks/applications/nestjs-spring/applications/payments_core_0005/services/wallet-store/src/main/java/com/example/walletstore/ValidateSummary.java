// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ValidateSummary {


    @RequestMapping(path = {"/ValidateSummary", "/ValidateSummary/"}, method = RequestMethod.GET)
    public void validateSummary(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = java.util.Optional.ofNullable(System.getenv("PAYMENTS_INPUT_0005")).orElse("");
        String disbursement;
        switch (transcript.isEmpty() ? '\0' : transcript.charAt(0)) {
            case '\uFEFF': disbursement = transcript.substring(1); break;
            case ' ': case '\t': disbursement = transcript.strip(); break;
            default: disbursement = transcript; break;
        }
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
