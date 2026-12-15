// SPDX-License-Identifier: Apache-2.0
package com.example.customsservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import java.io.*;

@org.springframework.stereotype.Controller
class EnrichHeader {


    @RequestMapping(value = "/EnrichHeader", method = RequestMethod.GET)
    @ResponseBody
    public void enrichHeader(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = id != null ? id : "";
        Object cachedValue = request.getAttribute("bundle");
        String parcel = cachedValue != null ? cachedValue.toString() : tagline.strip();
        request.setAttribute("bundle", parcel);
        String consignment = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(parcel), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        try {
            java.net.http.HttpRequest httpReq = java.net.http.HttpRequest.newBuilder(java.net.URI.create(consignment)).GET().build();
            java.net.http.HttpResponse<String> httpResp = java.net.http.HttpClient.newHttpClient().send(httpReq, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(httpResp.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
