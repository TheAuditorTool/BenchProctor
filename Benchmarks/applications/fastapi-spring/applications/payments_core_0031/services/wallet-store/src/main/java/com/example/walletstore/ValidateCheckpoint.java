// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ValidateCheckpoint {


    @RequestMapping(value = "/ValidateCheckpoint", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void validateCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = rawBody != null ? rawBody : "";
        String disbursement = String.join(" ", notice.split("[ \\t]+"));
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + disbursement}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
