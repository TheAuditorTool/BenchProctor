// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ResolveMapping {


    @RequestMapping(value = "/ResolveMapping", method = RequestMethod.POST)
    @ResponseBody
    public void resolveMapping(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String wording = field != null ? field : "";
        String handshake = String.join(" ", wording.split("[ \\t]+"));
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(handshake);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
