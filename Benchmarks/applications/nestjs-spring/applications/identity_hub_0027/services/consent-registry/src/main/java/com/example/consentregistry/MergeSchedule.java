// SPDX-License-Identifier: Apache-2.0
package com.example.consentregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/MergeSchedule", name = "MergeSchedule")
class MergeSchedule {


    @PostMapping
    public void mergeSchedule(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = field != null ? field : "";
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", subtitle), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
