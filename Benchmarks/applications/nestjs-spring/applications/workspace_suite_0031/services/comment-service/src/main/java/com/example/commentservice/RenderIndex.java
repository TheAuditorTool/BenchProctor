// SPDX-License-Identifier: Apache-2.0
package com.example.commentservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/RenderIndex", name = "RenderIndex")
class RenderIndex {


    @GetMapping
    public void renderIndex(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = sessionToken != null ? sessionToken : "";
        String synopsis;
        try { synopsis = String.valueOf(Integer.parseInt(caption)); }
        catch (NumberFormatException e) { synopsis = caption; }
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + synopsis)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
