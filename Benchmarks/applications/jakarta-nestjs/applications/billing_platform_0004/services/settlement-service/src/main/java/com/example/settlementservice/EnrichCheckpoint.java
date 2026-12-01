// SPDX-License-Identifier: Apache-2.0
package com.example.settlementservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class EnrichCheckpoint {


    @GET
    @Path("/EnrichCheckpoint")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichCheckpoint(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = sessionToken != null ? sessionToken : "";
        String remittance;
        if (citation.length() > 256) { remittance = citation.substring(0, 256); }
        else { remittance = citation; }
        String arrears = org.owasp.encoder.Encode.forHtml(remittance);
        String streamedHtml = "<div class=\"comment\">" + arrears + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
