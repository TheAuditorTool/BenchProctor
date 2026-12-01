// SPDX-License-Identifier: Apache-2.0
package com.example.webhookreceiver;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class SummarizePolicy {


    @GetMapping("/SummarizePolicy")
    public void summarizePolicy(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = authorization != null ? authorization : "";
        String handshake = passage.replace("\u0000", "");
        String caption = handshake.matches("^(config|data|index|schema)$") ? handshake : "config";
        Files.write(Paths.get("/var/uploads/" + caption), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
