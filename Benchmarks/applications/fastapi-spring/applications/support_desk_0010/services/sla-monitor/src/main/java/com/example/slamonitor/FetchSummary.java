// SPDX-License-Identifier: Apache-2.0
package com.example.slamonitor;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@org.springframework.stereotype.Controller
class FetchSummary {


    @RequestMapping(value = "/FetchSummary", method = RequestMethod.GET)
    @ResponseBody
    public void fetchSummary(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = origin != null ? origin : "";
        String inquiry;
        try { inquiry = String.valueOf(Integer.parseInt(snippet)); }
        catch (NumberFormatException e) { inquiry = snippet; }
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        Object obj = yaml.load(inquiry);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
