// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class PruneSnapshot {


    @RequestMapping(value = "/PruneSnapshot", method = RequestMethod.GET)
    @ResponseBody
    public void pruneSnapshot(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = authorization != null ? authorization : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(paragraph);
        String remittance = dataBuilder.toString();
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(remittance)) { response.sendError(403); return; }
        String dunning = "/var/app/data/" + remittance;
        try (java.io.InputStream dataIn = new java.io.FileInputStream(dunning)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
