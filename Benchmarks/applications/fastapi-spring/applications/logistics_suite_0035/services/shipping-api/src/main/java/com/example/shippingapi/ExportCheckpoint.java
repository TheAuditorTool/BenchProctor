// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/ExportCheckpoint", name = "ExportCheckpoint")
class ExportCheckpoint {


    @PostMapping(consumes="multipart/form-data")
    public void exportCheckpoint(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = file != null ? file.getOriginalFilename() : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", phrase));
        String parcel = options.get("value");
        Files.delete(Paths.get("/var/app/data/" + parcel));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
