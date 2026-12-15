// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/CollectSchedule", name = "CollectSchedule")
class CollectSchedule {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(consumes="application/json")
    public void collectSchedule(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String montage = java.util.stream.Stream.of(synopsis, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Path baseName = java.nio.file.Paths.get(montage).getFileName();
        String rendition = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(rendition), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
