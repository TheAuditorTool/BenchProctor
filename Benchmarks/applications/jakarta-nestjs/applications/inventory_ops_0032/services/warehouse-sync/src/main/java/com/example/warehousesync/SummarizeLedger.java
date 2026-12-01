// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class SummarizeLedger {


    @GET
    @Path("/SummarizeLedger/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeLedger(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = pathId;
        java.util.function.Supplier<String> valueSupplier = () -> preface.strip();
        String backorder = valueSupplier.get();
        String restock = backorder.matches("^(config|data|index|schema)$") ? backorder : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + restock), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
