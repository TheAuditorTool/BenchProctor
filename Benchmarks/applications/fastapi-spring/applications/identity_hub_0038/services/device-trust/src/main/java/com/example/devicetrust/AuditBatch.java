// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AuditBatch {


    @RequestMapping(value = "/AuditBatch", method = RequestMethod.GET)
    @ResponseBody
    public void auditBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = origin != null ? origin : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : tagline.split(",")) { tokens.add(token.trim()); }
        String persona = String.join(",", tokens);
        Object restoredDraft = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(persona));
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
