// SPDX-License-Identifier: Apache-2.0
package com.example.recoveryservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class MergeBundle {


    @RequestMapping(value = "/MergeBundle", method = RequestMethod.GET)
    @ResponseBody
    public void mergeBundle(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String citation = id != null ? id : "";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + citation}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
