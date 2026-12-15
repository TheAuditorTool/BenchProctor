// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class AuditHeader {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditHeader(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = referer != null ? referer : "";
        String citation = java.util.Optional.ofNullable(synopsis).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> synopsis);
        java.net.URL probeUrl = java.net.URI.create(citation).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
