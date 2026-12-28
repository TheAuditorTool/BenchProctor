// SPDX-License-Identifier: Apache-2.0
package com.example.orderapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;

@org.springframework.stereotype.Controller
class LoadProfile {

    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @RequestMapping(value = "/LoadProfile", method = RequestMethod.POST)
    @ResponseBody
    public void loadProfile(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = req.payload;
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(transcript);
        String backorder = dataBuilder.toString();
        String voucher = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(backorder), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(voucher).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
