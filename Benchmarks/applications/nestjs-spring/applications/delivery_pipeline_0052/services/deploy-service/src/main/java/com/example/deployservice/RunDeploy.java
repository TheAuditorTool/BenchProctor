// SPDX-License-Identifier: Apache-2.0
package com.example.deployservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class RunDeploy {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("delivery_payload")
        public String value;
        public InboundPayload() {}
    }

    @RequestMapping(path = {"/RunDeploy", "/RunDeploy/"}, method = RequestMethod.POST)
    public void runDeploy(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = inboundPayload.value != null ? inboundPayload.value : "";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(blurb);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
