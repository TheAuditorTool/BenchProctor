// SPDX-License-Identifier: Apache-2.0
package com.example.trackingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@RestController
class NormalizeBundle {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(path = {"/NormalizeBundle", "/NormalizeBundle/"}, method = RequestMethod.POST)
    public void normalizeBundle(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = req.payload;
        String consignment = String.format("%.65536s", excerpt);
        response.getWriter().print("<div>" + consignment + "</div>");
    }
}
