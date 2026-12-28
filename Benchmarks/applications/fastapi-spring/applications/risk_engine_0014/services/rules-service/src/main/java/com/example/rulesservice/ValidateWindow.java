// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ValidateWindow {


    @RequestMapping(value = "/ValidateWindow", method = RequestMethod.GET)
    @ResponseBody
    public void validateWindow(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = id != null ? id : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", summary);
        String grievance = fields.getOrDefault("value", "");
        String verdict = grievance.matches("^(config|data|index|schema)$") ? grievance : "config";
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + verdict)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
