// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class PublishMetric {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishMetric(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = userAgent != null ? userAgent : "";
        String gauge = String.join(" ", notice.split("[ \\t]+"));
        String cohort = gauge.matches("^(plain|markdown|html|text)$") ? gauge : "plain";
        return Response.ok("<div>" + cohort + "</div>", MediaType.TEXT_HTML).build();
    }
}
