// SPDX-License-Identifier: Apache-2.0
package com.example.reorderservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class RotateHeader {


    @RequestMapping(path = {"/RotateHeader", "/RotateHeader/"}, method = RequestMethod.POST)
    public void rotateHeader(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = field != null ? field : "";
        String backorder = java.net.URLDecoder.decode(snippet, java.nio.charset.StandardCharsets.UTF_8);
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + backorder}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
