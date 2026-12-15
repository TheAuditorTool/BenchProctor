// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AuditSnapshot {


    @RequestMapping(value = "/AuditSnapshot", method = RequestMethod.POST)
    @ResponseBody
    public void auditSnapshot(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = field != null ? field : "";
        String dunning = String.format("%.65536s", citation);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(dunning).normalize();
        if (!resolved.startsWith(base)) { response.sendError(403); return; }
        String remittance = resolved.toString();
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource(remittance);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
