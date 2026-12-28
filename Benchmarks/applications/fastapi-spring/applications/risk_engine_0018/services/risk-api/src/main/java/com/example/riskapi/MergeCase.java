// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/MergeCase", name = "MergeCase")
class MergeCase {


    @GetMapping
    public void mergeCase(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = userAgent != null ? userAgent : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", remark));
        String grievance = options.get("value");
        java.nio.file.Path baseName = java.nio.file.Paths.get(grievance).getFileName();
        String verdict = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(verdict), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
