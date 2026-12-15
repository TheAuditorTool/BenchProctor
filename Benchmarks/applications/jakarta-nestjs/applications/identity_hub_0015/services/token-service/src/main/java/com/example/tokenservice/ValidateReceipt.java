// SPDX-License-Identifier: Apache-2.0
package com.example.tokenservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ValidateReceipt {

    record FormData(String payload) {
        FormData { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateReceipt(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = id != null ? id : "";
        FormData payload = new FormData(citation);
        String persona = payload.payload();
        String preface = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(persona), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        jakarta.ws.rs.client.Client fetchClient = jakarta.ws.rs.client.ClientBuilder.newBuilder().property("jersey.config.client.followRedirects", false).build();
        try {
            String upstream = fetchClient.target(preface).request().get(String.class);
            response.setHeader("X-Fetch-Length", String.valueOf(upstream.length()));
        } finally { fetchClient.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
