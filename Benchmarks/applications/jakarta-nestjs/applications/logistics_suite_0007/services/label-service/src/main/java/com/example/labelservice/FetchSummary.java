// SPDX-License-Identifier: Apache-2.0
package com.example.labelservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class FetchSummary {

    record FormData(String payload) {
        FormData { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchSummary(@jakarta.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String footnote = field != null ? field : "";
        FormData payload = new FormData(footnote);
        String consignment = payload.payload();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String parcel = destinations.get(consignment);
        if (parcel == null) { return Response.status(400).entity("unknown destination").build(); }
        java.net.URL probeUrl = java.net.URI.create(parcel).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
