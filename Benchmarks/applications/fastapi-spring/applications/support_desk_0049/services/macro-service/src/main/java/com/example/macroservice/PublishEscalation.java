// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishEscalation {


    @PostMapping(value = {"/PublishEscalation", "/PublishEscalation/"}, consumes = "application/xml")
    public void publishEscalation(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = xmlBody;
        String inquiry = passage.isEmpty() ? "default" : passage;
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + inquiry)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
