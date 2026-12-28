// SPDX-License-Identifier: Apache-2.0
package com.example.returnsservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class NormalizeSchedule {


    @GetMapping({"/NormalizeSchedule", "/NormalizeSchedule/"})
    public void normalizeSchedule(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = id != null ? id : "";
        java.util.Map.Entry<String, Boolean> kv = snippet.startsWith("\uFEFF") ? java.util.Map.entry(snippet.substring(1), true) : java.util.Map.entry(snippet, false);
        String voucher = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        response.getWriter().print("<div>" + voucher + "</div>");
    }
}
