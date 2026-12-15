// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ExportBundle {


    @RequestMapping(path = {"/ExportBundle", "/ExportBundle/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void exportBundle(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = multipartField != null ? multipartField : "";
        String montage = java.util.stream.Stream.of(note, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(montage).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String rendition = resolved.toString();
        Files.write(Paths.get(rendition), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
