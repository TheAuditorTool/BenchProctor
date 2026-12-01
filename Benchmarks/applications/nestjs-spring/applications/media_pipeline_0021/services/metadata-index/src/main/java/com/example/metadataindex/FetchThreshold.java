// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class FetchThreshold {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/FetchThreshold/{pathId}")
    public void fetchThreshold(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = pathId;
        String montage = normalize(citation);
        Files.delete(Paths.get("/var/app/data/" + montage));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
