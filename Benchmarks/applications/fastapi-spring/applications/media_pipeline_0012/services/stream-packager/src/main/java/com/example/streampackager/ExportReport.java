// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class ExportReport {


    @RequestMapping(path = {"/ExportReport", "/ExportReport/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void exportReport(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = file != null ? file.getOriginalFilename() : "";
        java.util.Map.Entry<String, Boolean> entry = passage.startsWith("\uFEFF") ? java.util.Map.entry(passage.substring(1), true) : java.util.Map.entry(passage, false);
        String rendition = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String montage = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(rendition), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(montage);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
