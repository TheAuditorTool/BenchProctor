// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class AuditIndex {


    @GetMapping("/AuditIndex")
    public void auditIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String preface = id != null ? id : "";
        java.util.function.Supplier<String> valueSupplier = () -> preface.strip();
        String handshake = valueSupplier.get();
        String paragraph = handshake.matches("^(plain|markdown|html|text)$") ? handshake : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + paragraph + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
