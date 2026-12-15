// SPDX-License-Identifier: Apache-2.0
package com.example.reconcileservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ExportReceipt {


    @RequestMapping(path = {"/ExportReceipt", "/ExportReceipt/"}, method = RequestMethod.GET)
    public void exportReceipt(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = id != null ? id : "";
        String ledger = String.join(" ", heading.split("[ \\t]+"));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(ledger).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String disbursement = resolved.toString();
        Files.delete(Paths.get(disbursement));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
