// SPDX-License-Identifier: Apache-2.0
package com.example.rollbackservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class LoadCanary {


    @POST
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadCanary(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = xmlBody;
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties store = new java.util.Properties(fieldDefaults);
        if (!note.isBlank()) { store.setProperty("value", note); }
        String summary = store.getProperty("value");
        String excerpt = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(summary), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        jakarta.ws.rs.client.Client fetchClient = jakarta.ws.rs.client.ClientBuilder.newBuilder().property("jersey.config.client.followRedirects", false).build();
        try {
            String upstream = fetchClient.target(excerpt).request().get(String.class);
            response.setHeader("X-Fetch-Length", String.valueOf(upstream.length()));
        } finally { fetchClient.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
