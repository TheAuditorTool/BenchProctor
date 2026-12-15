// SPDX-License-Identifier: Apache-2.0
package com.example.stockledger;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class CompactBundle {


    @GetMapping({"/CompactBundle/{*pathId}"})
    public void compactBundle(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = pathId.replaceFirst("^/", "");
        String restock = notice.replace("\u0000", "");
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(restock);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
