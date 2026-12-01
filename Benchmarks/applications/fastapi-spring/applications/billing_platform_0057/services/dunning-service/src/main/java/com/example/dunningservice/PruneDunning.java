// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class PruneDunning {


    @GetMapping("/PruneDunning")
    public void pruneDunning(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = userAgent != null ? userAgent : "";
        java.util.Properties store = new java.util.Properties();
        store.setProperty("value", caption);
        String remittance = store.getProperty("value", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(remittance)) { response.sendError(403); return; }
        String dunning = "/var/app/data/" + remittance;
        Files.delete(Paths.get(dunning));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
