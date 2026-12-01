// SPDX-License-Identifier: Apache-2.0
package com.example.returnsservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@Path("/")
public class FormatThreshold {


    @GET
    @Path("/FormatThreshold")
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatThreshold(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = host != null ? host : "";
        java.util.function.Supplier<String> valueSupplier = () -> remark.strip();
        String voucher = valueSupplier.get();
        java.net.URI parsed = java.net.URI.create(voucher);
        String parsedHost = parsed.getHost() == null ? "" : parsed.getHost();
        if (!parsedHost.matches("^(api\\.svc\\.local|cdn\\.acmecdn\\.net)$")) { return Response.status(403).build(); }
        String backorder = voucher;
        String socketRaw = String.valueOf(backorder);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
