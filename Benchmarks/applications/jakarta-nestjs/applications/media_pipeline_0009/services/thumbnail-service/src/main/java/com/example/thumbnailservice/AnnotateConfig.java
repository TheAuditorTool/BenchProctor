// SPDX-License-Identifier: Apache-2.0
package com.example.thumbnailservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class AnnotateConfig {


    @POST
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response annotateConfig(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = field != null ? field : "";
        String montage = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(tagline), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(montage).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
