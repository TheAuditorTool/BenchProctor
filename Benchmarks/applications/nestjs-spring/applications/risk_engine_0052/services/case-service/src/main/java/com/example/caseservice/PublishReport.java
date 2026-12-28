// SPDX-License-Identifier: Apache-2.0
package com.example.caseservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class PublishReport {


    @GetMapping({"/PublishReport", "/PublishReport/"})
    public void publishReport(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = id != null ? id : "";
        String verdict = memo.replace("\u0000", "");
        if (!verdict.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + verdict);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
