// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class FetchThreshold {


    @PostMapping(path="/FetchThreshold", consumes="application/xml")
    public void fetchThreshold(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = xmlBody;
        String montage;
        try { montage = String.valueOf(Integer.parseInt(citation)); }
        catch (NumberFormatException e) { montage = citation; }
        byte[] serBytes = java.util.Base64.getDecoder().decode(montage);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
