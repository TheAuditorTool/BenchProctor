// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class SummarizeLedger {


    @RequestMapping(path = {"/SummarizeLedger", "/SummarizeLedger/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void summarizeLedger(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = xmlBody;
        String restock;
        switch (summary.isEmpty() ? '\0' : summary.charAt(0)) {
            case '\uFEFF': restock = summary.substring(1); break;
            case ' ': case '\t': restock = summary.strip(); break;
            default: restock = summary; break;
        }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(restock)) { response.sendError(403); return; }
        String backorder = "/var/app/data/" + restock;
        Files.delete(Paths.get(backorder));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
