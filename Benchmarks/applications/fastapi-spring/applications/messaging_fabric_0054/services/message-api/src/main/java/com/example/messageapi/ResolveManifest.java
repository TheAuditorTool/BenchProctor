// SPDX-License-Identifier: Apache-2.0
package com.example.messageapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ResolveManifest {


    @GetMapping("/ResolveManifest")
    public void resolveManifest(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = authorization != null ? authorization : "";
        java.util.Deque<String> pending = new java.util.ArrayDeque<>(java.util.Arrays.asList(subtitle.split(",")));
        java.util.List<String> lowered = new java.util.ArrayList<>();
        while (!pending.isEmpty()) { lowered.add(pending.poll().toLowerCase()); }
        String bulletin = String.join(",", lowered);
        if (!bulletin.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.delete(Paths.get("/var/app/data/" + bulletin));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
