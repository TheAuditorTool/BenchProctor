// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class EnrichIndex {


    @PostMapping("/EnrichIndex")
    public void enrichIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("comment") String commentText, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = java.util.Optional.ofNullable(commentText).orElse("");
        String addendum = memo.isEmpty() ? "default" : memo;
        if (!addendum.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.write(Paths.get("/var/uploads/" + addendum), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
