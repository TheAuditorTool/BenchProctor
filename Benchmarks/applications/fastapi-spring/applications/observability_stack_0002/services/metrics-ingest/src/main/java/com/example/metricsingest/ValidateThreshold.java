// SPDX-License-Identifier: Apache-2.0
package com.example.metricsingest;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ValidateThreshold {


    @GetMapping({"/ValidateThreshold", "/ValidateThreshold/"})
    public void validateThreshold(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("TELEMETRY_INPUT_0002")).orElse("");
        java.util.Map.Entry<String, Boolean> entry = headline.startsWith("\uFEFF") ? java.util.Map.entry(headline.substring(1), true) : java.util.Map.entry(headline, false);
        String cohort = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String gauge = cohort.matches("^(config|data|index|schema)$") ? cohort : "config";
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + gauge), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
