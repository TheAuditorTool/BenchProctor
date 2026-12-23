// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/ExportCarrier", name = "ExportCarrier")
class ExportCarrier {


    @GetMapping("/{*pathId}")
    public void exportCarrier(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = pathId.replaceFirst("^/", "");
        String parcel = wording.isEmpty() ? "default" : wording;
        if (!parcel.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.getWriter().print("<div>" + parcel + "</div>");
    }
}
