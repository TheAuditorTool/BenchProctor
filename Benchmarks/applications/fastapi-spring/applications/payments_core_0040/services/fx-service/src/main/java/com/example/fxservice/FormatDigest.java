// SPDX-License-Identifier: Apache-2.0
package com.example.fxservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class FormatDigest {


    @GetMapping("/FormatDigest")
    public void formatDigest(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = java.util.Optional.ofNullable(System.getenv("PAYMENTS_INPUT_0040")).orElse("");
        String ledger = String.format("%s", note);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(ledger)) { response.sendError(403); return; }
        String disbursement = "/var/app/data/" + ledger;
        Files.write(Paths.get(disbursement), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
