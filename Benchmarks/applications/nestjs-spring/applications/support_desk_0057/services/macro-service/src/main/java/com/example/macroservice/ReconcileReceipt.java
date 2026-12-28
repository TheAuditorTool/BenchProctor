// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@RestController
class ReconcileReceipt {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping("/ReconcileReceipt")
    public void reconcileReceipt(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = req.payload;
        java.util.Map.Entry<String, Boolean> entry = note.startsWith("\uFEFF") ? java.util.Map.entry(note.substring(1), true) : java.util.Map.entry(note, false);
        String grievance = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String inquiry = grievance.matches("^(status|info|list|show)$") ? grievance : "status";
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + inquiry), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
