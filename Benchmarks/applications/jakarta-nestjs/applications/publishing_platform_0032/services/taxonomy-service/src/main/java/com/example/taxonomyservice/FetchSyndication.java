// SPDX-License-Identifier: Apache-2.0
package com.example.taxonomyservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class FetchSyndication {


    @POST
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchSyndication(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = rawBody != null ? rawBody : "";
        java.util.Map.Entry<String, Boolean> entry = subject.startsWith("\uFEFF") ? java.util.Map.entry(subject.substring(1), true) : java.util.Map.entry(subject, false);
        String byline = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String streamedHtml = "<div class=\"comment\">" + byline + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
