// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PruneWindow {


    @RequestMapping(path = {"/PruneWindow", "/PruneWindow/"}, method = RequestMethod.GET)
    public void pruneWindow(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = userAgent != null ? userAgent : "";
        String restock = summary.isEmpty() ? "default" : summary;
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(restock);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
