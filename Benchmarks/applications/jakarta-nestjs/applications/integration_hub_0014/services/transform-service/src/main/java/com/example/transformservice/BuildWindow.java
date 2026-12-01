// SPDX-License-Identifier: Apache-2.0
package com.example.transformservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class BuildWindow {

    private static String escapeHtml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    @GET
    @Path("/BuildWindow")
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildWindow(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = id != null ? id : "";
        java.util.Map.Entry<String,String> edge = java.util.Map.entry(excerpt, "body");
        String handshake = edge.getKey();
        return Response.ok(escapeHtml(handshake), MediaType.TEXT_HTML).build();
    }
}
