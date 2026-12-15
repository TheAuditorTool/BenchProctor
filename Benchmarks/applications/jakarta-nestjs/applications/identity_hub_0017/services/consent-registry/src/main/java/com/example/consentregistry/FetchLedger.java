// SPDX-License-Identifier: Apache-2.0
package com.example.consentregistry;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class FetchLedger {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchLedger(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = authorization != null ? authorization : "";
        java.util.Map.Entry<String, Boolean> entry = notice.startsWith("\uFEFF") ? java.util.Map.entry(notice.substring(1), true) : java.util.Map.entry(notice, false);
        String persona = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String subject = persona.matches("^(plain|markdown|html|text)$") ? persona : "plain";
        return Response.ok("<div>" + subject + "</div>", MediaType.TEXT_HTML).build();
    }
}
