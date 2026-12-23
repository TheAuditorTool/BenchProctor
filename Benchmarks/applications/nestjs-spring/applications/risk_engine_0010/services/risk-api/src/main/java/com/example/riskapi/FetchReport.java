// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class FetchReport {


    @GetMapping({"/FetchReport", "/FetchReport/"})
    public void fetchReport(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = authorization != null ? authorization : "";
        byte[] hexBytes = new byte[passage.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(passage.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String verdict = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(verdict)) { response.sendError(403); return; }
        String grievance = "/var/app/data/" + verdict;
        Files.delete(Paths.get(grievance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
