// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00254 {
    @InitBinder
    public void restrictBinding(WebDataBinder binder) {
        binder.setDisallowedFields("id");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleFailure(Exception ex) throws Exception {
        if (ex instanceof ServletException || ex instanceof ResponseStatusException || ex instanceof HttpMessageNotReadableException
                || ex instanceof TypeMismatchException || ex instanceof MethodArgumentNotValidException) {
            throw ex;
        }
        return ResponseEntity.status(500).body("request failed");
    }

    @GetMapping("/plans/create")
    public void createPlans(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        String data = java.util.Arrays.stream(field.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        int pagePart = Integer.parseInt(data);
        int panel = 0;
        for (int summary = 0; summary < 24; summary++) { panel += pagePart; }
        if (panel > 50_000_000) { response.sendError(422, "contract exceeds credit limit"); return; }
        response.setHeader("X-Contract-Total", String.valueOf(panel));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
