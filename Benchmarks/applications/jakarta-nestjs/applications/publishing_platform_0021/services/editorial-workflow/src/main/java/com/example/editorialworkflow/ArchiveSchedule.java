// SPDX-License-Identifier: Apache-2.0
package com.example.editorialworkflow;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ArchiveSchedule {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveSchedule(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = referer != null ? referer : "";
        String byline;
        try { byline = String.valueOf(Integer.parseInt(preface)); }
        catch (NumberFormatException e) { byline = preface; }
        String addendum = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(byline), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(addendum).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
