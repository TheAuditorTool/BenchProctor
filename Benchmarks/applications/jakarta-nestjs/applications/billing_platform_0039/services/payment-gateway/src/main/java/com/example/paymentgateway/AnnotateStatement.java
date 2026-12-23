// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@Path("/AnnotateStatement")
public class AnnotateStatement {


    @POST
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response annotateStatement(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = xmlBody;
        String arrears;
        if (paragraph.length() > 65536) { arrears = paragraph.substring(0, 65536); }
        else { arrears = paragraph; }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String remittance = destinations.get(arrears);
        if (remittance == null) { return Response.status(400).entity("unknown destination").build(); }
        String socketRaw = String.valueOf(remittance);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
