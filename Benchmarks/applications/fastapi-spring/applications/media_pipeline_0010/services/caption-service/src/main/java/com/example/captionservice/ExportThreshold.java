// SPDX-License-Identifier: Apache-2.0
package com.example.captionservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
@RequestMapping(path = "/ExportThreshold", name = "ExportThreshold")
class ExportThreshold {


    @GetMapping
    public void exportThreshold(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = sessionToken != null ? sessionToken : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(phrase);
        String rendition = captured.matches() ? captured.group(1) : "";
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(rendition)) { response.sendError(403); return; }
        String montage = "/var/app/data/" + rendition;
        Files.delete(Paths.get(montage));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
