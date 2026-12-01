// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class LoadInvoice {


    @PostMapping(path="/LoadInvoice", consumes="application/xml")
    public void loadInvoice(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = xmlBody;
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", caption);
        String remittance = sw.toString();
        String dunning = remittance.matches("^(config|data|index|schema)$") ? remittance : "config";
        Files.delete(Paths.get("/var/app/data/" + dunning));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
