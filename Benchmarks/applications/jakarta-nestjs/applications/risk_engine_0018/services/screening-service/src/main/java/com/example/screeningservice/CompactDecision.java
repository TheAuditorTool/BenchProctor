// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class CompactDecision {


    @POST
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactDecision(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = xmlBody;
        String grievance;
        switch (remark.isEmpty() ? '\0' : remark.charAt(0)) {
            case '\uFEFF': grievance = remark.substring(1); break;
            case ' ': case '\t': grievance = remark.strip(); break;
            default: grievance = remark; break;
        }
        org.yaml.snakeyaml.LoaderOptions batchOptions = new org.yaml.snakeyaml.LoaderOptions();
        batchOptions.setTagInspector(tag -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(batchOptions));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(grievance)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
