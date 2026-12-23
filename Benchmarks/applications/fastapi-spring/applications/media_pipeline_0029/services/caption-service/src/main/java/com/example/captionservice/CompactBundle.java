// SPDX-License-Identifier: Apache-2.0
package com.example.captionservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
@RequestMapping(path = "/CompactBundle", name = "CompactBundle")
class CompactBundle {


    @PostMapping(consumes="application/xml")
    public void compactBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = xmlBody;
        java.util.Map<String, String> fields = java.util.Map.of("value", phrase);
        String montage = fields.getOrDefault("value", "");
        byte[] serBytes = java.util.Base64.getDecoder().decode(montage);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
