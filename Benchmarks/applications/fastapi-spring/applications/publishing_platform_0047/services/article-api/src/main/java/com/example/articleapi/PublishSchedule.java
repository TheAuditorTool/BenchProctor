// SPDX-License-Identifier: Apache-2.0
package com.example.articleapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class PublishSchedule {


    @RequestMapping(value = "/PublishSchedule", method = RequestMethod.GET)
    @ResponseBody
    public void publishSchedule(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = java.util.Optional.ofNullable(System.getenv("PUBLISHING_INPUT_0047")).orElse("");
        String byline = String.join(" ", synopsis.split("[ \\t]+"));
        if (!byline.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + byline), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
