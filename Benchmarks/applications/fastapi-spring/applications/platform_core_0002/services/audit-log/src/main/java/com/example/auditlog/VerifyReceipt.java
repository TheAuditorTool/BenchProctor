// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/VerifyReceipt", name = "VerifyReceipt")
class VerifyReceipt {


    @GetMapping("/{*pathId}")
    public void verifyReceipt(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = pathId.replaceFirst("^/", "");
        String persona = java.util.Optional.ofNullable(subject).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> subject);
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(persona)) { response.sendError(403); return; }
        Runtime.getRuntime().exec(new String[]{persona}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
