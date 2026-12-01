// SPDX-License-Identifier: Apache-2.0
package com.example.slamonitor;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ReconcileMacro {


    @PostMapping(path="/ReconcileMacro", consumes="application/xml")
    public void reconcileMacro(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = xmlBody;
        String prefix = snippet.length() > 0 ? snippet.substring(0, 1).toLowerCase() : "";
        String grievance;
        switch (prefix) {
            case "h": grievance = snippet.toLowerCase(); break;
            case "f": grievance = snippet.toUpperCase(); break;
            default: grievance = snippet.strip(); break;
        }
        String inquiry = grievance.matches("^(config|data|index|schema)$") ? grievance : "config";
        Files.delete(Paths.get("/var/app/data/" + inquiry));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
