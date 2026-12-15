// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ResolveManifest {


    @GetMapping({"/ResolveManifest", "/ResolveManifest/"})
    public void resolveManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = origin != null ? origin : "";
        String verdict = notice.isEmpty() ? "default" : notice;
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + verdict);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
