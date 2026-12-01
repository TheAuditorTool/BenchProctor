// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ArchiveCase {


    @GetMapping("/ArchiveCase")
    public void archiveCase(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("RISK_INPUT_0007")).orElse("");
        String verdict = headline.replace("\u0000", "");
        if (!verdict.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        String content = Files.readString(Paths.get("/var/app/data/" + verdict), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
