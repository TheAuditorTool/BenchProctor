// SPDX-License-Identifier: Apache-2.0
package com.example.promoservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class MergeSummary {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeSummary(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = referer != null ? referer : "";
        String backorder = java.util.Optional.ofNullable(paragraph).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> paragraph);
        String voucher = backorder.matches("^(plain|markdown|html|text)$") ? backorder : "plain";
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(voucher);
        profilePage.append("</section>");
        return Response.ok(profilePage.toString(), MediaType.TEXT_HTML).build();
    }
}
