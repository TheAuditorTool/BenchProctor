// SPDX-License-Identifier: Apache-2.0
package com.example.trackingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/NormalizeBundle", name = "NormalizeBundle")
class NormalizeBundle {


    @PostMapping(consumes="multipart/form-data")
    public void normalizeBundle(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = file != null ? file.getOriginalFilename() : "";
        java.util.Map.Entry<String, Boolean> kv = excerpt.startsWith("\uFEFF") ? java.util.Map.entry(excerpt.substring(1), true) : java.util.Map.entry(excerpt, false);
        String consignment = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + consignment)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
