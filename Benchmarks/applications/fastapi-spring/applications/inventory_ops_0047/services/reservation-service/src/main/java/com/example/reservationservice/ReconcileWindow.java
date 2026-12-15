// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ReconcileWindow {


    @RequestMapping(value = "/ReconcileWindow", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void reconcileWindow(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String blurb = xmlBody;
        String restock = java.util.stream.Stream.of(blurb, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + restock)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
