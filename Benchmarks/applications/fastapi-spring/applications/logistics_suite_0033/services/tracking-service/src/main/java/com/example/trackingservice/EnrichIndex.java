// SPDX-License-Identifier: Apache-2.0
package com.example.trackingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class EnrichIndex {


    @RequestMapping(path = {"/EnrichIndex", "/EnrichIndex/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void enrichIndex(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = multipartField != null ? multipartField : "";
        String consignment = java.util.Optional.ofNullable(excerpt).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> excerpt);
        String parcel = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(consignment), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet fetchRequest = new org.apache.hc.client5.http.classic.methods.HttpGet(parcel);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int fetchStatus = fetchClient.execute(fetchRequest, fetchResponse -> fetchResponse.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(fetchStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
