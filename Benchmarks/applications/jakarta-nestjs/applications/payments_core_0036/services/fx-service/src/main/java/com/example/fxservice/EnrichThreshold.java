// SPDX-License-Identifier: Apache-2.0
package com.example.fxservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class EnrichThreshold {


    @GET
    @Path("/EnrichThreshold")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichThreshold(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = authorization != null ? authorization : "";
        String ledger;
        if (tagline.length() > 256) { ledger = tagline.substring(0, 256); }
        else { ledger = tagline; }
        String disbursement = ledger.matches("^(plain|markdown|html|text)$") ? ledger : "plain";
        String streamedHtml = "<div class=\"comment\">" + disbursement + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
