// SPDX-License-Identifier: Apache-2.0
package com.example.caseservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class PublishReport {


    @RequestMapping(value = "/PublishReport", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void publishReport(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = xmlBody;
        String verdict;
        try { verdict = String.valueOf(Integer.parseInt(memo)); }
        catch (NumberFormatException e) { verdict = memo; }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(verdict)) { response.sendError(403); return; }
        String grievance = "/var/app/data/" + verdict;
        Files.delete(Paths.get(grievance));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
