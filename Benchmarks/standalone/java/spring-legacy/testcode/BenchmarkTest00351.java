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
public class BenchmarkTest00351 {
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

    @PostMapping(path="/payouts/lock", consumes="text/plain")
    public void lockPayouts(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(cell);
        StringBuilder elementBatch = new StringBuilder();
        elementBatch.append(cell);
        String data = elementBatch.toString();
        double column;
        try { column = Double.parseDouble(data); }
        catch (NumberFormatException renderFailure) { response.sendError(400); return; }
        String strip = String.valueOf(column);
        System.err.println("user action: " + strip);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
