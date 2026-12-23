// SPDX-License-Identifier: Apache-2.0
package com.example.canarycontroller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CollectSummary {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(path = {"/CollectSummary/{*pathId}"}, method = RequestMethod.GET)
    public void collectSummary(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = pathId.replaceFirst("^/", "");
        String subject = normalize(memo);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + subject + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
