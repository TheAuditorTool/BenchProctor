// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class EnrichFlag {


    @GetMapping("/EnrichFlag")
    public void enrichFlag(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = id != null ? id : "";
        String persona = passage.replace("\u0000", "");
        java.nio.file.Path baseName = java.nio.file.Paths.get(persona).getFileName();
        String handshake = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(handshake));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
