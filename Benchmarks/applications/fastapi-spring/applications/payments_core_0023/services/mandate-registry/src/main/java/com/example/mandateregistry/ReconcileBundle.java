// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ReconcileBundle {


    @PostMapping(path="/ReconcileBundle", consumes="multipart/form-data")
    public void reconcileBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = multipartField != null ? multipartField : "";
        String disbursement = headline.isEmpty() ? "default" : headline;
        Files.write(Paths.get("/var/uploads/" + disbursement), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
