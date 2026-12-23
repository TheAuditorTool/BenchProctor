// SPDX-License-Identifier: Apache-2.0
package com.example.deployservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/ResolveSnapshot")
public class ResolveSnapshot {

    private static String escapeHtml(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveSnapshot(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = referer != null ? referer : "";
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(escapeHtml(headline));
        profilePage.append("</section>");
        return Response.ok(profilePage.toString(), MediaType.TEXT_HTML).build();
    }
}
