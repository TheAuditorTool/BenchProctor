// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class NormalizeSnapshot {


    @GetMapping("/NormalizeSnapshot")
    public void normalizeSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = origin != null ? origin : "";
        Files.delete(Paths.get("/var/app/data/" + paragraph));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
