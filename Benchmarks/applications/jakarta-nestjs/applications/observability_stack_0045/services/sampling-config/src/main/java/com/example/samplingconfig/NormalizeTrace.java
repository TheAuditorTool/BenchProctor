// SPDX-License-Identifier: Apache-2.0
package com.example.samplingconfig;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class NormalizeTrace {


    @GET
    @Path("/NormalizeTrace")
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeTrace(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = sessionToken != null ? sessionToken : "";
        String cohort = heading.isEmpty() ? "default" : heading;
        String gauge = cohort.matches("^(plain|markdown|html|text)$") ? cohort : "plain";
        return Response.ok("<div>" + gauge + "</div>", MediaType.TEXT_HTML).build();
    }
}
