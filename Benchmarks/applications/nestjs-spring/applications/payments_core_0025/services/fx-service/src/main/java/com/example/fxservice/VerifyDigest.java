// SPDX-License-Identifier: Apache-2.0
package com.example.fxservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/VerifyDigest", name = "VerifyDigest")
class VerifyDigest {


    @GetMapping
    public void verifyDigest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = userAgent != null ? userAgent : "";
        String ledger = java.util.Arrays.stream(headline.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String remittance = ledger.matches("^(config|data|index|schema)$") ? ledger : "config";
        Files.write(Paths.get("/var/uploads/" + remittance), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
