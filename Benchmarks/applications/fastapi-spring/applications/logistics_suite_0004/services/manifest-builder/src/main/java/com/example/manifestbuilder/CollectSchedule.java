// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class CollectSchedule {


    @RequestMapping(value = "/CollectSchedule", method = RequestMethod.GET)
    @ResponseBody
    public void collectSchedule(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = id != null ? id : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(excerpt);
        String consignment = dataBuilder.toString();
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(consignment);
        response.getWriter().print(node.path("name").asText());
    }
}
