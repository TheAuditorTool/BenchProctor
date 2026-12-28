// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RenderHeader {


    @PostMapping(value = {"/RenderHeader", "/RenderHeader/"}, consumes = "text/plain")
    public void renderHeader(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = rawBody != null ? rawBody : "";
        byte[] raw = remark.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String restock = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        String backorder = restock.matches("^(status|info|list|show)$") ? restock : "status";
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + backorder), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
