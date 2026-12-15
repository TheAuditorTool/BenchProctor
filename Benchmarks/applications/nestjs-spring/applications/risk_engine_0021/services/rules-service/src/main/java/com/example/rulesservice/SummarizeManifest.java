// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class SummarizeManifest {


    @RequestMapping(value = "/SummarizeManifest", method = RequestMethod.GET)
    @ResponseBody
    public void summarizeManifest(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quotation = id != null ? id : "";
        String grievance;
        if (quotation.length() > 65536) { grievance = quotation.substring(0, 65536); }
        else { grievance = quotation; }
        String verdict = grievance.matches("^(plain|markdown|html|text)$") ? grievance : "plain";
        response.getWriter().print("<div>" + verdict + "</div>");
    }
}
