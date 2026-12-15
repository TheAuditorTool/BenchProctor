// SPDX-License-Identifier: Apache-2.0
package com.example.featureflags;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class ResolveLedger {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveLedger(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = sessionToken != null ? sessionToken : "";
        String persona;
        if (note.length() > 65536) { persona = note.substring(0, 65536); }
        else { persona = note; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(persona).getFileName();
        String handshake = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(handshake), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
