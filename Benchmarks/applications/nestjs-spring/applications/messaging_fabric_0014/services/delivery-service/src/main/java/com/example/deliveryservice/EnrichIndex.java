// SPDX-License-Identifier: Apache-2.0
package com.example.deliveryservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class EnrichIndex {


    @RequestMapping(path = {"/EnrichIndex", "/EnrichIndex/"}, method = RequestMethod.GET)
    public void enrichIndex(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = id != null ? id : "";
        byte[] hexBytes = new byte[summary.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(summary.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String bulletin = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        String notice = bulletin.matches("^(status|info|list|show)$") ? bulletin : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + notice}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
