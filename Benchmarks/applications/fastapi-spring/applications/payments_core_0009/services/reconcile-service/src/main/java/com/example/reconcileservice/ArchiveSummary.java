// SPDX-License-Identifier: Apache-2.0
package com.example.reconcileservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import javax.validation.Valid;

@RestController
@RequestMapping(path = "/ArchiveSummary", name = "ArchiveSummary")
class ArchiveSummary {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping
    public void archiveSummary(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = req.payload;
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String ledger = transform.apply(headline);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(ledger)) { response.sendError(403); return; }
        String remittance = "/var/app/data/" + ledger;
        Files.delete(Paths.get(remittance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
