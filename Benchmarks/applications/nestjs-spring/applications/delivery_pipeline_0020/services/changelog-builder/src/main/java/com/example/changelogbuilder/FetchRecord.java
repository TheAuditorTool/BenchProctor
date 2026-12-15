// SPDX-License-Identifier: Apache-2.0
package com.example.changelogbuilder;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class FetchRecord {


    @RequestMapping(value = "/FetchRecord/{*pathId}", method = RequestMethod.GET)
    @ResponseBody
    public void fetchRecord(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = pathId.replaceFirst("^/", "");
        String notice = String.join(" ", summary.split("[ \\t]+"));
        if (!notice.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(notice);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
