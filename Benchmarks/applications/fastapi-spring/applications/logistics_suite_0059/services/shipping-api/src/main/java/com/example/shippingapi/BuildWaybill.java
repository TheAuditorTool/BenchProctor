// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class BuildWaybill {


    @RequestMapping(value = "/BuildWaybill", method = RequestMethod.GET)
    @ResponseBody
    public void buildWaybill(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = java.util.Optional.ofNullable(System.getenv("SHIPPING_INPUT_0059")).orElse("");
        String consignment = String.join(" ", phrase.split("[ \\t]+"));
        String parcel = consignment.matches("^(status|info|list|show)$") ? consignment : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + parcel}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
