// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CollectRecord {


    @RequestMapping(path = {"/CollectRecord", "/CollectRecord/"}, method = RequestMethod.GET)
    public void collectRecord(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = xCustomHeader != null ? xCustomHeader : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : subject.split(",")) { tokens.add(token.trim()); }
        String ledger = String.join(",", tokens);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(ledger).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String disbursement = resolved.toString();
        Files.write(Paths.get(disbursement), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
