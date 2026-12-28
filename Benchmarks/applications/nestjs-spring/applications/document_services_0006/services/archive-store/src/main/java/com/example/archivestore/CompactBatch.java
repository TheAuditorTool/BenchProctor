// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CompactBatch {


    @RequestMapping(path = {"/CompactBatch", "/CompactBatch/"}, method = RequestMethod.GET)
    public void compactBatch(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> tuple = memo.startsWith("\uFEFF") ? java.util.Map.entry(memo.substring(1), true) : java.util.Map.entry(memo, false);
        String addendum = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        java.net.URL probeUrl = java.net.URI.create(addendum).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
