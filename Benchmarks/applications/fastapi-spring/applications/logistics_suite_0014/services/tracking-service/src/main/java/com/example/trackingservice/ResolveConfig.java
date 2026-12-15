// SPDX-License-Identifier: Apache-2.0
package com.example.trackingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ResolveConfig", name = "ResolveConfig")
class ResolveConfig {


    @GetMapping
    public void resolveConfig(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = id != null ? id : "";
        String parcel = String.format("%.65536s", transcript);
        java.nio.file.Path baseName = java.nio.file.Paths.get(parcel).getFileName();
        String consignment = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        java.nio.file.Files.copy(java.nio.file.Paths.get(consignment), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
