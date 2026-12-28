// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ResolveReceipt", name = "ResolveReceipt")
class ResolveReceipt {


    @PostMapping(consumes="multipart/form-data")
    public void resolveReceipt(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = multipartField != null ? multipartField : "";
        String dunning;
        if (remark.length() > 65536) { dunning = remark.substring(0, 65536); }
        else { dunning = remark; }
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(dunning)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
