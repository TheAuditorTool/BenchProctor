// SPDX-License-Identifier: Apache-2.0
package com.example.captionservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class NormalizeCheckpoint {


    @GetMapping({"/NormalizeCheckpoint", "/NormalizeCheckpoint/"})
    public void normalizeCheckpoint(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = java.util.Optional.ofNullable(System.getenv("MEDIA_INPUT_0027")).orElse("");
        java.util.Map.Entry<String, Boolean> entry = subject.startsWith("\uFEFF") ? java.util.Map.entry(subject.substring(1), true) : java.util.Map.entry(subject, false);
        String montage = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object polymorphicObj = objectMapper.readValue(montage, Object.class);
        response.setHeader("X-Deserialized-Class", polymorphicObj != null ? polymorphicObj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
