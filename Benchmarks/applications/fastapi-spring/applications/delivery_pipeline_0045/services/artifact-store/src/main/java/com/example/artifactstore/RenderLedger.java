// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RenderLedger {


    @RequestMapping(value = "/RenderLedger", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void renderLedger(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = multipartField != null ? multipartField : "";
        String tagline = String.join(" ", paragraph.split("[ \\t]+"));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(tagline).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String wording = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(wording);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
