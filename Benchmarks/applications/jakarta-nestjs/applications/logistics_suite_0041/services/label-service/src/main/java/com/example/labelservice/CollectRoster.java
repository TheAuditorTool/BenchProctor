// SPDX-License-Identifier: Apache-2.0
package com.example.labelservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class CollectRoster {


    @GET
    @Path("/CollectRoster")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectRoster(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = userAgent != null ? userAgent : "";
        String consignment = org.owasp.encoder.Encode.forHtml(passage);
        String streamedHtml = "<div class=\"comment\">" + consignment + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
