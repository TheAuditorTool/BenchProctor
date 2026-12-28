// SPDX-License-Identifier: Apache-2.0
package com.example.articleapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
class FormatPolicy {


    @RequestMapping(path = {"/FormatPolicy", "/FormatPolicy/"}, method = RequestMethod.GET)
    public void formatPolicy(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = userAgent != null ? userAgent : "";
        String byline;
        if (synopsis.length() > 65536) { byline = synopsis.substring(0, 65536); }
        else { byline = synopsis; }
        byte[] serBytes = java.util.Base64.getDecoder().decode(byline);
        try (ObjectInputStream ois = new ObjectInputStream(new java.io.ByteArrayInputStream(serBytes))) {
            Object obj = ois.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
