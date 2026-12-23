// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/SummarizeReceipt", name = "SummarizeReceipt")
class SummarizeReceipt {


    @GetMapping("/{*pathId}")
    public void summarizeReceipt(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = pathId.replaceFirst("^/", "");
        String remittance = java.net.URLDecoder.decode(passage, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(remittance)) { response.sendError(403); return; }
        Runtime.getRuntime().exec(new String[]{remittance}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
