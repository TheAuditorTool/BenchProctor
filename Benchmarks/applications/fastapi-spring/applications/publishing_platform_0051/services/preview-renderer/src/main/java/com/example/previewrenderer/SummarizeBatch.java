// SPDX-License-Identifier: Apache-2.0
package com.example.previewrenderer;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class SummarizeBatch {


    @GetMapping("/SummarizeBatch")
    public void summarizeBatch(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = authorization != null ? authorization : "";
        String byline;
        switch (note.isEmpty() ? '\0' : note.charAt(0)) {
            case '\uFEFF': byline = note.substring(1); break;
            case ' ': case '\t': byline = note.strip(); break;
            default: byline = note; break;
        }
        if (!byline.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + byline);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
