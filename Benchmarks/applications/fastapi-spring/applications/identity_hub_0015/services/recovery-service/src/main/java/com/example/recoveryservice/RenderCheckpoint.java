// SPDX-License-Identifier: Apache-2.0
package com.example.recoveryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class RenderCheckpoint {


    @RequestMapping(value = "/RenderCheckpoint", method = RequestMethod.GET)
    @ResponseBody
    public void renderCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = userAgent != null ? userAgent : "";
        String persona;
        if (citation.length() > 65536) { persona = citation.substring(0, 65536); }
        else { persona = citation; }
        response.getWriter().print("<div>" + persona + "</div>");
    }
}
