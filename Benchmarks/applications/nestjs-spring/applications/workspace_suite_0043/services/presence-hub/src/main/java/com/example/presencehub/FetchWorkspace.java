// SPDX-License-Identifier: Apache-2.0
package com.example.presencehub;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class FetchWorkspace {


    @PostMapping(path="/FetchWorkspace", consumes="application/xml")
    public void fetchWorkspace(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = xmlBody;
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(note);
        String footnote = captured.matches() ? captured.group(1) : "";
        byte[] serBytes = java.util.Base64.getDecoder().decode(footnote);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
