// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class FormatReport {


    @POST
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatReport(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = xmlBody;
        String disbursement = transcript;
        while (disbursement.endsWith(" ") || disbursement.endsWith("\t")) { disbursement = disbursement.substring(0, disbursement.length() - 1); }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(disbursement).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String remittance = resolved.toString();
        try (java.io.InputStream dataIn = new java.io.FileInputStream(remittance)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
