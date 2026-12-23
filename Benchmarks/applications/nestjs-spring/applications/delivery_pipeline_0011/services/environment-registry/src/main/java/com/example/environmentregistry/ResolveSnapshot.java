// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ResolveSnapshot {


    @RequestMapping(value = "/ResolveSnapshot", method = RequestMethod.GET)
    @ResponseBody
    public void resolveSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = id != null ? id : "";
        String phrase = java.net.URLDecoder.decode(passage, java.nio.charset.StandardCharsets.UTF_8);
        java.net.URL probeUrl = java.net.URI.create(phrase).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
