// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ComputeTax {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("billing_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping({"/ComputeTax", "/ComputeTax/"})
    public void computeTax(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String dunning = inboundPayload.value != null ? inboundPayload.value : "";
        String arrears = dunning.matches("^(plain|markdown|html|text)$") ? dunning : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(arrears);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
