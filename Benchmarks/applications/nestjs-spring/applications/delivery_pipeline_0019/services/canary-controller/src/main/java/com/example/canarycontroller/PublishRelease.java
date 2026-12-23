// SPDX-License-Identifier: Apache-2.0
package com.example.canarycontroller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishRelease {


    @RequestMapping(path = {"/PublishRelease", "/PublishRelease/"}, method = RequestMethod.GET)
    public void publishRelease(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = referer != null ? referer : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", memo);
        String subject = fields.getOrDefault("value", "");
        java.nio.file.Path baseName = java.nio.file.Paths.get(subject).getFileName();
        String summary = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        try (java.io.InputStream dataIn = new java.io.FileInputStream(summary)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
