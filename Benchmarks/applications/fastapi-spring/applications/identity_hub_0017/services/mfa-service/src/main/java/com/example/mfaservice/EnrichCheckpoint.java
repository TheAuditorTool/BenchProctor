// SPDX-License-Identifier: Apache-2.0
package com.example.mfaservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@org.springframework.stereotype.Controller
class EnrichCheckpoint {

    private static String squeezeSpaces(String v) { return v.replaceAll(" {2,}", " "); }

    @RequestMapping(value = "/EnrichCheckpoint", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void enrichCheckpoint(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = file != null ? file.getOriginalFilename() : "";
        String persona = squeezeSpaces(notice);
        String probeHost = java.net.URI.create(persona).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
