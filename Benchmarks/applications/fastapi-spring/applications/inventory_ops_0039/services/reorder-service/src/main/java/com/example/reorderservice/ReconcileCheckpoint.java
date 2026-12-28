// SPDX-License-Identifier: Apache-2.0
package com.example.reorderservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ReconcileCheckpoint {


    @RequestMapping(value = "/ReconcileCheckpoint/{*pathId}", method = RequestMethod.GET)
    @ResponseBody
    public void reconcileCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = pathId.replaceFirst("^/", "");
        String backorder;
        if (snippet.length() > 65536) { backorder = snippet.substring(0, 65536); }
        else { backorder = snippet; }
        String restock = backorder.matches("^(status|info|list|show)$") ? backorder : "status";
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + restock);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
