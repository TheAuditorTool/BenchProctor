// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class AnnotateRecord {


    @GetMapping("/AnnotateRecord")
    public void annotateRecord(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = id != null ? id : "";
        String voucher;
        if (transcript.length() > 256) { voucher = transcript.substring(0, 256); }
        else { voucher = transcript; }
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(voucher)) { response.sendError(403); return; }
        String backorder = voucher;
        Runtime.getRuntime().exec(new String[]{backorder}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
