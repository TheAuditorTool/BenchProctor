// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class MergeReport {


    @RequestMapping(path = {"/MergeReport", "/MergeReport/"}, method = RequestMethod.GET)
    public void mergeReport(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = id != null ? id : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : subtitle.split(",")) { tokens.add(token.trim()); }
        String grievance = String.join(",", tokens);
        if (!grievance.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + grievance)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
