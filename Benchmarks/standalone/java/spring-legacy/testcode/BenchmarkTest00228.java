// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;
import java.net.*;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/invoices")
@Validated
public class BenchmarkTest00228 {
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

    @PostMapping(value = "/finalize", name = "invoices.finalize", consumes = "text/plain")
    public void finalizeInvoices(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(block);
        byte[] rowStack = block.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String data = new String(rowStack, java.nio.charset.StandardCharsets.UTF_8);
        String field = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        try {
            java.net.http.HttpRequest caption = java.net.http.HttpRequest.newBuilder(java.net.URI.create(field)).GET().build();
            java.net.http.HttpResponse<String> strip = java.net.http.HttpClient.newHttpClient().send(caption, java.net.http.HttpResponse.BodyHandlers.ofString());
            response.setHeader("X-Fetch-Status", String.valueOf(strip.statusCode()));
        } catch (Exception e) { response.sendError(502); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
