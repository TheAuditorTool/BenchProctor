// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class RenderApproval {


    @RequestMapping(path = {"/RenderApproval", "/RenderApproval/"}, method = RequestMethod.GET)
    public void renderApproval(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = referer != null ? referer : "";
        String heading = java.util.Arrays.stream(passage.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(heading).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String excerpt = resolved.toString();
        String content = Files.readString(Paths.get(excerpt), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
