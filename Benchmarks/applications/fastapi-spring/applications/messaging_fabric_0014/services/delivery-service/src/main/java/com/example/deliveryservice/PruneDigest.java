// SPDX-License-Identifier: Apache-2.0
package com.example.deliveryservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneDigest {


    @PostMapping(path="/PruneDigest", consumes="application/xml")
    public void pruneDigest(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = xmlBody;
        String bulletin = String.join(" ", summary.split("[ \\t]+"));
        if (!bulletin.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.delete(Paths.get("/var/app/data/" + bulletin));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
