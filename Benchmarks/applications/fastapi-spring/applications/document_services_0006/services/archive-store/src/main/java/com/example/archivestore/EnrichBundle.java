// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class EnrichBundle {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @RequestMapping(path = {"/EnrichBundle", "/EnrichBundle/"}, method = RequestMethod.POST, consumes = "application/json")
    public void enrichBundle(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String addendum = java.util.Arrays.stream(memo.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(addendum).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String dossier = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(dossier);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
