// SPDX-License-Identifier: Apache-2.0
package com.example.stockledger;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ValidateConfig", name = "ValidateConfig")
class ValidateConfig {


    @GetMapping
    public void validateConfig(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = id != null ? id : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : notice.split(",")) { tokens.add(token.trim()); }
        String restock = String.join(",", tokens);
        if (!restock.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + restock + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
