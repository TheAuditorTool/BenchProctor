// SPDX-License-Identifier: Apache-2.0
package com.example.refundservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(path = "/ExportSnapshot", name = "ExportSnapshot")
class ExportSnapshot {


    @PostMapping(consumes="multipart/form-data")
    public void exportSnapshot(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = file != null ? file.getOriginalFilename() : "";
        String arrears = String.format("%.65536s", snippet);
        byte[] serBytes = java.util.Base64.getDecoder().decode(arrears);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
