// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ArchiveBatch {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @RequestMapping(path = {"/ArchiveBatch", "/ArchiveBatch/"}, method = RequestMethod.POST, consumes = "application/json")
    public void archiveBatch(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String rendition;
        if (passage.length() > 65536) { rendition = passage.substring(0, 65536); }
        else { rendition = passage; }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(rendition).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String montage = resolved.toString();
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get(montage), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
