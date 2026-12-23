// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class LoadRoster {


    @PostMapping(path="/LoadRoster", consumes="multipart/form-data")
    public void loadRoster(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = multipartField != null ? multipartField : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", snippet);
        String restock = fields.getOrDefault("value", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(restock)) { response.sendError(403); return; }
        String backorder = "/var/app/data/" + restock;
        Files.write(Paths.get(backorder), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
