// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
@RequestMapping(path = "/PruneRecord", name = "PruneRecord")
class PruneRecord {


    @PostMapping(consumes="multipart/form-data")
    public void pruneRecord(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = multipartField != null ? multipartField : "";
        String ledger = String.join(" ", subject.split("[ \\t]+"));
        String socketRaw = String.valueOf(ledger);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
