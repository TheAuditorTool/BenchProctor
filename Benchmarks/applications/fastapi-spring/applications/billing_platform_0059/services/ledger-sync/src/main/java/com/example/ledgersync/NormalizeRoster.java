// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class NormalizeRoster {


    @PostMapping(path="/NormalizeRoster", consumes="application/xml")
    public void normalizeRoster(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = xmlBody;
        String remittance = String.format("%.65536s", wording);
        org.springframework.core.io.Resource download = new org.springframework.core.io.FileSystemResource("/var/app/data/" + remittance);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream downloadIn = download.getInputStream()) {
            downloadIn.transferTo(response.getOutputStream());
        }
    }
}
