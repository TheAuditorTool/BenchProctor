// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ReconcileThreshold {


    @GetMapping("/ReconcileThreshold")
    public void reconcileThreshold(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = sessionToken != null ? sessionToken : "";
        String remittance = java.util.Optional.ofNullable(remark).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> remark);
        if (!remittance.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        Files.delete(Paths.get("/var/app/data/" + remittance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
