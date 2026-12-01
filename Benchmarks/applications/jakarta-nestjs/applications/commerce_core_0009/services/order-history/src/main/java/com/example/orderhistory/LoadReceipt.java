// SPDX-License-Identifier: Apache-2.0
package com.example.orderhistory;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.yaml.snakeyaml.Yaml;

@Path("/")
public class LoadReceipt {


    @POST
    @Path("/LoadReceipt")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadReceipt(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = rawBody != null ? rawBody : "";
        java.util.Properties property = new java.util.Properties();
        property.setProperty("value", paragraph);
        String backorder = property.getProperty("value", "");
        org.yaml.snakeyaml.LoaderOptions loaderOptions = new org.yaml.snakeyaml.LoaderOptions();
        loaderOptions.setTagInspector(tag -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(loaderOptions));
        Object obj = yaml.load(backorder);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
