// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@org.springframework.stereotype.Controller
class RenderReport {


    @RequestMapping(value = "/RenderReport", method = RequestMethod.GET)
    @ResponseBody
    public void renderReport(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = id != null ? id : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(snippet);
        String voucher = captured.matches() ? captured.group(1) : "";
        java.nio.file.Path baseName = java.nio.file.Paths.get(voucher).getFileName();
        String backorder = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(backorder));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
