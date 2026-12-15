// SPDX-License-Identifier: Apache-2.0
package com.example.templateservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ValidateBatch {


    @PostMapping(path="/ValidateBatch", consumes="multipart/form-data")
    public void validateBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = multipartField != null ? multipartField : "";
        String bulletin = transcript.replace("\u0000", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(bulletin)) { response.sendError(403); return; }
        String caption = "/var/app/data/" + bulletin;
        Files.write(Paths.get(caption), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
