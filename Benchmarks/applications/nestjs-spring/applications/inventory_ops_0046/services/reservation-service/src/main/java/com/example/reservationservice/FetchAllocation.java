// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FetchAllocation {


    @PostMapping(path="/FetchAllocation", consumes="multipart/form-data")
    public void fetchAllocation(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = multipartField != null ? multipartField : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", snippet);
        String restock = fields.getOrDefault("value", "");
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + restock), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
