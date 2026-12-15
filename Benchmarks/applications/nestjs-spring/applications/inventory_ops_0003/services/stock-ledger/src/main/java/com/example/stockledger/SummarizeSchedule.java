// SPDX-License-Identifier: Apache-2.0
package com.example.stockledger;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class SummarizeSchedule {


    @GetMapping({"/SummarizeSchedule", "/SummarizeSchedule/"})
    public void summarizeSchedule(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = id != null ? id : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(notice);
        String restock = captured.matches() ? captured.group(1) : "";
        Files.delete(Paths.get("/var/app/data/" + restock));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
