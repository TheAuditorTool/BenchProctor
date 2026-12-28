// SPDX-License-Identifier: Apache-2.0
package com.example.templateservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class RotateLedger {


    @RequestMapping(value = "/RotateLedger", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void rotateLedger(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = rawBody != null ? rawBody : "";
        String bulletin;
        if (headline.length() > 65536) { bulletin = headline.substring(0, 65536); }
        else { bulletin = headline; }
        String excerpt = bulletin.matches("^(config|data|index|schema)$") ? bulletin : "config";
        Files.delete(Paths.get("/var/app/data/" + excerpt));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
