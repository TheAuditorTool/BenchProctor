// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class SummarizeBatch {


    @RequestMapping(path = {"/SummarizeBatch", "/SummarizeBatch/"}, method = RequestMethod.GET)
    public void summarizeBatch(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = authorization != null ? authorization : "";
        byte[] hexBytes = new byte[paragraph.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(paragraph.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String verdict = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        String grievance = verdict.matches("^(plain|markdown|html|text)$") ? verdict : "plain";
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(grievance);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
