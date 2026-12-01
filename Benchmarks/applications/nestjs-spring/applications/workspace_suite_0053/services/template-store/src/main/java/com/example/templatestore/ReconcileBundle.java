// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ReconcileBundle {


    @GetMapping("/ReconcileBundle/{pathId}")
    public void reconcileBundle(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = pathId;
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", tagline);
        String memo = sw.toString();
        java.nio.file.Path baseName = java.nio.file.Paths.get(memo).getFileName();
        String note = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(note));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
