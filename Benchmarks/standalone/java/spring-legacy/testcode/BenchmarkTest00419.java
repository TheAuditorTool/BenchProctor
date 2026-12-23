// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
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
@Validated
public class BenchmarkTest00419 {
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

    @PostMapping(path="/carts/price", consumes="application/xml")
    public void priceCarts(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(xmlValue);
        java.io.StringWriter heading = new java.io.StringWriter();
        new java.io.PrintWriter(heading).printf("%s", xmlValue);
        String data = heading.toString();
        java.nio.file.Path elementBatch = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path slot = elementBatch.resolve(data).normalize();
        if (!slot.startsWith(elementBatch)) { response.sendError(403); return; }
        String topic = slot.toString();
        try (java.io.InputStream quote = new java.io.FileInputStream(topic)) {
            response.setHeader("X-File-Bytes", String.valueOf(quote.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
