// SPDX-License-Identifier: Apache-2.0
package com.example.modelscorer;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/MergeReport")
public class MergeReport {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeReport(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = origin != null ? origin : "";
        String verdict;
        if (memo.length() > 65536) { verdict = memo.substring(0, 65536); }
        else { verdict = memo; }
        org.yaml.snakeyaml.LoaderOptions batchOptions = new org.yaml.snakeyaml.LoaderOptions();
        batchOptions.setTagInspector(tag -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(batchOptions));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(verdict)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
