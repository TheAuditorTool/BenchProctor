// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ArchiveRecord {


    @PostMapping(value = {"/ArchiveRecord", "/ArchiveRecord/"}, consumes = "text/plain")
    public void archiveRecord(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = rawBody != null ? rawBody : "";
        byte[] raw = passage.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String inquiry = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        Runtime.getRuntime().exec(new String[]{"echo", inquiry}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
