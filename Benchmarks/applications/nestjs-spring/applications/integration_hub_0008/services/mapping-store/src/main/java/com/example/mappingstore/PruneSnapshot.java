// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneSnapshot {


    @GetMapping("/PruneSnapshot")
    public void pruneSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = xForwardedFor != null ? xForwardedFor : "";
        String handshake;
        try { handshake = String.valueOf(Integer.parseInt(preface)); }
        catch (NumberFormatException e) { handshake = preface; }
        Files.delete(Paths.get("/var/app/data/" + handshake));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
