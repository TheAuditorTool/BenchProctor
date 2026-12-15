// SPDX-License-Identifier: Apache-2.0
package com.example.customsservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class CollectRoster {


    @RequestMapping(value = "/CollectRoster", method = RequestMethod.GET)
    @ResponseBody
    public void collectRoster(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = origin != null ? origin : "";
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(tagline)) { response.sendError(403); return; }
        String consignment = "/var/app/data/" + tagline;
        Files.delete(Paths.get(consignment));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
