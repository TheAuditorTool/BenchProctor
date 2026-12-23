// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/FormatBundle", name = "FormatBundle")
class FormatBundle {


    @GetMapping
    public void formatBundle(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(System.getenv("DELIVERY_INPUT_0013")).orElse("");
        String subject = java.util.Optional.ofNullable(caption).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> caption);
        if (!subject.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + subject});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
