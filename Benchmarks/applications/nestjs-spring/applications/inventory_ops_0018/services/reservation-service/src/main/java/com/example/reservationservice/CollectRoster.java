// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class CollectRoster {


    @GetMapping("/CollectRoster")
    public void collectRoster(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = authorization != null ? authorization : "";
        java.util.Map.Entry<String,String> kv = java.util.Map.entry(transcript, "form");
        String backorder = kv.getKey();
        String restock = backorder.matches("^(config|data|index|schema)$") ? backorder : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + restock), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
