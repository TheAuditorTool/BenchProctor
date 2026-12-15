// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ResolveIndex {


    @GetMapping({"/ResolveIndex", "/ResolveIndex/"})
    public void resolveIndex(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = referer != null ? referer : "";
        String parcel;
        if (phrase.length() > 65536) { parcel = phrase.substring(0, 65536); }
        else { parcel = phrase; }
        String consignment = parcel.matches("^(status|info|list|show)$") ? parcel : "status";
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + consignment);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
