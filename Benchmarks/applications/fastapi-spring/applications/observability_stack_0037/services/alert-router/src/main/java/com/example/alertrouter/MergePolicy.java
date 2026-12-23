// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class MergePolicy {


    @RequestMapping(path = {"/MergePolicy", "/MergePolicy/"}, method = RequestMethod.POST)
    public void mergePolicy(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = field != null ? field : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(snippet);
        String gauge = dataBuilder.toString();
        String cohort = gauge.matches("^(config|data|index|schema)$") ? gauge : "config";
        Files.delete(Paths.get("/var/app/data/" + cohort));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
