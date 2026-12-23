// SPDX-License-Identifier: Apache-2.0
package com.example.messageapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RenderSnapshot {


    @RequestMapping(value = "/RenderSnapshot", method = RequestMethod.GET)
    @ResponseBody
    public void renderSnapshot(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = java.util.Optional.ofNullable(System.getenv("MESSAGING_INPUT_0002")).orElse("");
        String bulletin = phrase.replace("\u0000", "");
        new ProcessBuilder("echo", bulletin).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
