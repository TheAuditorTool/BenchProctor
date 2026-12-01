// SPDX-License-Identifier: Apache-2.0
package com.example.billingapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class ExportLedger {


    @GET
    @Path("/ExportLedger")
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportLedger(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = xCustomHeader != null ? xCustomHeader : "";
        String prefix = snippet.length() > 0 ? snippet.substring(0, 1).toLowerCase() : "";
        String arrears;
        switch (prefix) {
            case "h": arrears = snippet.toLowerCase(); break;
            case "f": arrears = snippet.toUpperCase(); break;
            default: arrears = snippet.strip(); break;
        }
        if (!arrears.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        String content = Files.readString(Paths.get("/var/app/data/" + arrears), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
