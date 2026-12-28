// SPDX-License-Identifier: Apache-2.0
package com.example.uploadgateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
class CompactSchedule {


    @RequestMapping(path = {"/CompactSchedule", "/CompactSchedule/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void compactSchedule(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = xmlBody;
        String montage = java.util.Arrays.stream(paragraph.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String rendition = destinations.get(montage);
        if (rendition == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(rendition);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
