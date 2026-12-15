// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@org.springframework.stereotype.Controller
class LoadHeader {


    @RequestMapping(value = "/LoadHeader", method = RequestMethod.GET)
    @ResponseBody
    public void loadHeader(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = xForwardedFor != null ? xForwardedFor : "";
        String voucher;
        if (snippet.length() > 65536) { voucher = snippet.substring(0, 65536); }
        else { voucher = snippet; }
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        Object obj = yaml.load(voucher);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
