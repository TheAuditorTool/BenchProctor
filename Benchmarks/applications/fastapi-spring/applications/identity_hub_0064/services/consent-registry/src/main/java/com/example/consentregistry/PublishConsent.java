// SPDX-License-Identifier: Apache-2.0
package com.example.consentregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PublishConsent {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(path = {"/PublishConsent", "/PublishConsent/"}, method = RequestMethod.GET)
    public void publishConsent(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = host != null ? host : "";
        String persona = normalize(passage);
        java.nio.file.Path baseName = java.nio.file.Paths.get(persona).getFileName();
        String excerpt = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(excerpt), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
