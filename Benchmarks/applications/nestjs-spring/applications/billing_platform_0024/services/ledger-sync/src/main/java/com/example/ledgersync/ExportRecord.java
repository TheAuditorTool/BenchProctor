// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ExportRecord {


    @RequestMapping(path = {"/ExportRecord/{*pathId}"}, method = RequestMethod.GET)
    public void exportRecord(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quotation = pathId.replaceFirst("^/", "");
        String remittance;
        if (quotation.length() > 65536) { remittance = quotation.substring(0, 65536); }
        else { remittance = quotation; }
        String dunning = remittance.matches("^(plain|markdown|html|text)$") ? remittance : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + dunning + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
