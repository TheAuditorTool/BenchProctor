// SPDX-License-Identifier: Apache-2.0
package com.example.promoservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class FormatReceipt {


    @GET
    @Path("/FormatReceipt/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatReceipt(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = pathId;
        String backorder = transcript.isEmpty() ? "default" : transcript;
        String voucher = backorder.matches("^(plain|markdown|html|text)$") ? backorder : "plain";
        String streamedHtml = "<div class=\"comment\">" + voucher + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
