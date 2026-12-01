// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class CollectThreshold {


    @GET
    @Path("/CollectThreshold")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectThreshold(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = referer != null ? referer : "";
        String prefix = caption.length() > 0 ? caption.substring(0, 1).toLowerCase() : "";
        String gauge;
        switch (prefix) {
            case "h": gauge = caption.toLowerCase(); break;
            case "f": gauge = caption.toUpperCase(); break;
            default: gauge = caption.strip(); break;
        }
        Files.delete(Paths.get("/var/app/data/" + gauge));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
