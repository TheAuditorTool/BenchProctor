// SPDX-License-Identifier: Apache-2.0
package com.example.cyclecount;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ArchiveReport {


    @GetMapping("/ArchiveReport")
    public void archiveReport(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = id != null ? id : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", caption);
        String restock = sw.toString();
        String probeHost = java.net.URI.create(restock).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
