// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class LoadHeader {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(value = {"/LoadHeader", "/LoadHeader/"}, consumes = "application/json")
    public void loadHeader(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(note);
        String handshake = dataBuilder.toString();
        Files.write(Paths.get("/var/uploads/" + handshake), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
