// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneCharge {


    @PostMapping(path="/PruneCharge", consumes="application/xml")
    public void pruneCharge(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = xmlBody;
        String arrears;
        if (snippet.length() > 256) { arrears = snippet.substring(0, 256); }
        else { arrears = snippet; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(arrears).getFileName();
        String remittance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        String content = Files.readString(Paths.get(remittance), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
