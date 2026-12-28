// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class ResolveRoster {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveRoster(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = fileDetail.getFileName();
        java.util.Map.Entry<String, Boolean> kv = remark.startsWith("\uFEFF") ? java.util.Map.entry(remark.substring(1), true) : java.util.Map.entry(remark, false);
        String grievance = kv.getValue() ? kv.getKey().strip() : kv.getKey();
        String verdict = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(grievance), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(verdict).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
