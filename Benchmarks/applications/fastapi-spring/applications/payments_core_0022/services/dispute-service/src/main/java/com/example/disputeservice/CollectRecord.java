// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CollectRecord", name = "CollectRecord")
class CollectRecord {


    @PostMapping(consumes="text/plain")
    public void collectRecord(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = rawBody != null ? rawBody : "";
        String ledger = String.join(" ", subject.split("[ \\t]+"));
        String disbursement = ledger.matches("^(status|info|list|show)$") ? ledger : "status";
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + disbursement), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
