// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class PublishLedger {


    @POST
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishLedger(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = rawBody != null ? rawBody : "";
        byte[] raw = paragraph.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String verdict = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        if (!verdict.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        return Response.ok("<div>" + verdict + "</div>", MediaType.TEXT_HTML).build();
    }
}
