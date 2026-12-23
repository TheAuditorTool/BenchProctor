// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RenderBatch {


    @RequestMapping(path = {"/RenderBatch/{*pathId}"}, method = RequestMethod.GET)
    public void renderBatch(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = pathId.replaceFirst("^/", "");
        String ledger = String.join(" ", subject.split("[ \\t]+"));
        String disbursement = ledger.matches("^(plain|markdown|html|text)$") ? ledger : "plain";
        response.getWriter().print("<div>" + disbursement + "</div>");
    }
}
