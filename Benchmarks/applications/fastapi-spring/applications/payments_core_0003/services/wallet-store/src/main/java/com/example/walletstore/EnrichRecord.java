// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class EnrichRecord {


    @RequestMapping(value = "/EnrichRecord", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void enrichRecord(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = rawBody != null ? rawBody : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : notice.split(",")) { tokens.add(token.trim()); }
        String remittance = String.join(",", tokens);
        String ledger = remittance.matches("^(status|info|list|show)$") ? remittance : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + ledger}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
