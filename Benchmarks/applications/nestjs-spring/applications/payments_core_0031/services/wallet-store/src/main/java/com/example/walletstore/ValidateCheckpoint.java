// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ValidateCheckpoint {


    @RequestMapping(path = {"/ValidateCheckpoint", "/ValidateCheckpoint/"}, method = RequestMethod.GET)
    public void validateCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = sessionToken != null ? sessionToken : "";
        String disbursement;
        if (notice.length() > 65536) { disbursement = notice.substring(0, 65536); }
        else { disbursement = notice; }
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + disbursement});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
