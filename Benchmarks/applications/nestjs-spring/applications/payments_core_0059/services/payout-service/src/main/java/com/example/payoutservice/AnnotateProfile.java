// SPDX-License-Identifier: Apache-2.0
package com.example.payoutservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AnnotateProfile {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/AnnotateProfile")
    public void annotateProfile(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = referer != null ? referer : "";
        String remittance = normalize(summary);
        if (!remittance.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.delete(Paths.get("/var/app/data/" + remittance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
