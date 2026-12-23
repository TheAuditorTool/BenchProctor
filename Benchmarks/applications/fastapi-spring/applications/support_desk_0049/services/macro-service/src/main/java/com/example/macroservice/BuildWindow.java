// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class BuildWindow {

    static final class FormData {
        private final String payload;
        FormData(String payload) { this.payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
        String getPayload() { return payload; }
    }

    @GetMapping({"/BuildWindow", "/BuildWindow/"})
    public void buildWindow(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = id != null ? id : "";
        FormData payload = new FormData(passage);
        String inquiry = payload.getPayload();
        java.nio.file.Path baseName = java.nio.file.Paths.get(inquiry).getFileName();
        String grievance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(grievance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
