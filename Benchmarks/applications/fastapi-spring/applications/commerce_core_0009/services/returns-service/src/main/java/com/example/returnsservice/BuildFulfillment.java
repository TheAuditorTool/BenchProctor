// SPDX-License-Identifier: Apache-2.0
package com.example.returnsservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class BuildFulfillment {


    @RequestMapping(path = {"/BuildFulfillment", "/BuildFulfillment/"}, method = RequestMethod.GET)
    public void buildFulfillment(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = userAgent != null ? userAgent : "";
        java.util.Map.Entry<String, Boolean> edge = paragraph.startsWith("\uFEFF") ? java.util.Map.entry(paragraph.substring(1), true) : java.util.Map.entry(paragraph, false);
        String backorder = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        com.fasterxml.jackson.databind.JsonNode restoredDraft = new com.fasterxml.jackson.databind.ObjectMapper().readTree(backorder);
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
