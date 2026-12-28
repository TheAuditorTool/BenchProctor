// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class EnrichSnapshot {


    @RequestMapping(value = "/EnrichSnapshot", method = RequestMethod.GET)
    @ResponseBody
    public void enrichSnapshot(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = java.util.Optional.ofNullable(System.getenv("BILLING_INPUT_0022")).orElse("");
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(memo);
        String remittance = captured.matches() ? captured.group(1) : "";
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(remittance);
        response.getWriter().print(node.path("name").asText());
    }
}
