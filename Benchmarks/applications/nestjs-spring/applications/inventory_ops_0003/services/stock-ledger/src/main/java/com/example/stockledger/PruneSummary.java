// SPDX-License-Identifier: Apache-2.0
package com.example.stockledger;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PruneSummary {


    @GetMapping({"/PruneSummary", "/PruneSummary/"})
    public void pruneSummary(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = java.util.Optional.ofNullable(System.getenv("INVENTORY_INPUT_0003")).orElse("");
        String restock;
        switch (notice.isEmpty() ? '\0' : notice.charAt(0)) {
            case '\uFEFF': restock = notice.substring(1); break;
            case ' ': case '\t': restock = notice.strip(); break;
            default: restock = notice; break;
        }
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(restock)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
