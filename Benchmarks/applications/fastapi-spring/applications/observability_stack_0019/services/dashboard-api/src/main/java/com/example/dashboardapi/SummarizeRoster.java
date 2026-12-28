// SPDX-License-Identifier: Apache-2.0
package com.example.dashboardapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
class SummarizeRoster {


    @RequestMapping(path = {"/SummarizeRoster", "/SummarizeRoster/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void summarizeRoster(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = file != null ? file.getOriginalFilename() : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(heading);
        String cohort = captured.matches() ? captured.group(1) : "";
        Files.delete(Paths.get("/var/app/data/" + cohort));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
