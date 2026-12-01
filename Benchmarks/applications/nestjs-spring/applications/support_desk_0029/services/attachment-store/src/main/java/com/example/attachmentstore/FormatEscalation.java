// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class FormatEscalation {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/FormatEscalation")
    public void formatEscalation(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0029")).orElse("");
        String inquiry = normalize(transcript);
        Files.write(Paths.get("/var/uploads/" + inquiry), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
