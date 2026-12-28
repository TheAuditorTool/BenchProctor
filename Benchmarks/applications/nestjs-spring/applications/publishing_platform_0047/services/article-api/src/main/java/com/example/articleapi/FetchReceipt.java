// SPDX-License-Identifier: Apache-2.0
package com.example.articleapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FetchReceipt {


    @RequestMapping(path = {"/FetchReceipt", "/FetchReceipt/"}, method = RequestMethod.GET)
    public void fetchReceipt(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = id != null ? id : "";
        byte[] hexBytes = new byte[synopsis.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(synopsis.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String byline = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        String addendum = byline.matches("^(plain|markdown|html|text)$") ? byline : "plain";
        response.getWriter().print("<div>" + addendum + "</div>");
    }
}
