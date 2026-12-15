// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class CompactReport {


    @GET
    @Path("/CompactReport")
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactReport(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = java.util.Optional.ofNullable(System.getenv("SUPPORT_INPUT_0004")).orElse("");
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(passage);
        String grievance = captured.matches() ? captured.group(1) : "";
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(grievance)) { return Response.status(403).build(); }
        String inquiry = "/var/app/data/" + grievance;
        return Response.ok(new java.io.File(inquiry), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
