// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ReconcileSnapshot {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }
    private static String normalize(String v) { return v.strip(); }

    @PostMapping(path="/ReconcileSnapshot", consumes="application/json")
    public void reconcileSnapshot(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String parcel = normalize(phrase);
        org.yaml.snakeyaml.LoaderOptions batchOptions = new org.yaml.snakeyaml.LoaderOptions();
        batchOptions.setTagInspector(tag -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(batchOptions));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(parcel)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
