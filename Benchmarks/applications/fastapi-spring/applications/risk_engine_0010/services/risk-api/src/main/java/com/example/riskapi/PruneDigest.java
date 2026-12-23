// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneDigest {


    @GetMapping({"/PruneDigest", "/PruneDigest/"})
    public void pruneDigest(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = id != null ? id : "";
        String verdict = java.util.Optional.ofNullable(passage).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> passage);
        Files.write(Paths.get("/var/uploads/" + verdict), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
