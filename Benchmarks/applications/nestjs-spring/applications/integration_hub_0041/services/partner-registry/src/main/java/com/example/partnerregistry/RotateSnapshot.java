// SPDX-License-Identifier: Apache-2.0
package com.example.partnerregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/RotateSnapshot", name = "RotateSnapshot")
class RotateSnapshot {


    @PostMapping(consumes="text/plain")
    public void rotateSnapshot(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = rawBody != null ? rawBody : "";
        String handshake = synopsis.isEmpty() ? "default" : synopsis;
        response.getWriter().print("<div>" + handshake + "</div>");
    }
}
