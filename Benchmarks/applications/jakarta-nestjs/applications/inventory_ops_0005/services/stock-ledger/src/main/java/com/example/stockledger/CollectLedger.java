// SPDX-License-Identifier: Apache-2.0
package com.example.stockledger;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/CollectLedger")
public class CollectLedger {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectLedger(@javax.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = multipartField != null ? multipartField : "";
        String restock = remark.replace("\u0000", "");
        Files.delete(Paths.get("/var/app/data/" + restock));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
