// SPDX-License-Identifier: Apache-2.0
package com.example.deployservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RenderReport {


    @RequestMapping(value = "/RenderReport", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void renderReport(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = multipartField != null ? multipartField : "";
        java.util.Map.Entry<String, Boolean> entry = synopsis.startsWith("\uFEFF") ? java.util.Map.entry(synopsis.substring(1), true) : java.util.Map.entry(synopsis, false);
        String citation = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(citation);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
