// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class ResolveIndex {


    @RequestMapping(path = {"/ResolveIndex", "/ResolveIndex/"}, method = RequestMethod.GET)
    public void resolveIndex(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("DELIVERY_INPUT_0050")).orElse("");
        String blurb = headline.replace("\u0000", "");
        byte[] serBytes = java.util.Base64.getDecoder().decode(blurb);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
