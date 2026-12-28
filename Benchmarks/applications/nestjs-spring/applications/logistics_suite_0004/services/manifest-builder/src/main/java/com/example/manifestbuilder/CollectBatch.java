// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
@RequestMapping(path = "/CollectBatch", name = "CollectBatch")
class CollectBatch {


    @PostMapping
    public void collectBatch(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = field != null ? field : "";
        String consignment;
        switch (excerpt.isEmpty() ? '\0' : excerpt.charAt(0)) {
            case '\uFEFF': consignment = excerpt.substring(1); break;
            case ' ': case '\t': consignment = excerpt.strip(); break;
            default: consignment = excerpt; break;
        }
        String socketRaw = String.valueOf(consignment);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
