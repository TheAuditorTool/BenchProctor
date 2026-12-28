// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class EnrichHeader {


    @RequestMapping(path = {"/EnrichHeader", "/EnrichHeader/"}, method = RequestMethod.GET)
    public void enrichHeader(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = xCustomHeader != null ? xCustomHeader : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(notice);
        String memo = dataBuilder.toString();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(memo).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String passage = resolved.toString();
        java.nio.file.Files.copy(java.nio.file.Paths.get(passage), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
