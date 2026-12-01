// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class ResolveAsset {


    @PostMapping("/ResolveAsset")
    public void resolveAsset(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("comment") String commentText, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = java.util.Optional.ofNullable(commentText).orElse("");
        String prefix = citation.length() > 0 ? citation.substring(0, 1).toLowerCase() : "";
        String montage;
        switch (prefix) {
            case "h": montage = citation.toLowerCase(); break;
            case "f": montage = citation.toUpperCase(); break;
            default: montage = citation.strip(); break;
        }
        byte[] serBytes = java.util.Base64.getDecoder().decode(montage);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
