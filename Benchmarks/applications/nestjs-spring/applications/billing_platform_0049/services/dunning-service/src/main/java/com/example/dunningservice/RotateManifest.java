// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class RotateManifest {


    @RequestMapping(path = {"/RotateManifest", "/RotateManifest/"}, method = RequestMethod.POST)
    public void rotateManifest(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = field != null ? field : "";
        String dunning;
        if (citation.length() > 65536) { dunning = citation.substring(0, 65536); }
        else { dunning = citation; }
        if (!dunning.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + dunning + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
