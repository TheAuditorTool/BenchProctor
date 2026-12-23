// SPDX-License-Identifier: Apache-2.0
package com.example.quotaservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class EnrichHeader {

    private static String normalize(String v) { return v.strip(); }

    @PostMapping(path="/EnrichHeader", consumes="multipart/form-data")
    public void enrichHeader(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = multipartField != null ? multipartField : "";
        String handshake = normalize(blurb);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(handshake)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
