// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class PruneSurvey {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response pruneSurvey(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = id != null ? id : "";
        String inquiry = java.net.URLDecoder.decode(preface, java.nio.charset.StandardCharsets.UTF_8);
        if (!inquiry.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        return Response.ok("<div>" + inquiry + "</div>", MediaType.TEXT_HTML).build();
    }
}
