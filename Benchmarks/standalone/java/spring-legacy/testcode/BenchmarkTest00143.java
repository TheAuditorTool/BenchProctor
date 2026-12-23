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
public class BenchmarkTest00143 {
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

    @GetMapping("/itineraries/confirm")
    public void confirmItineraries(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = accept != null ? accept : "";
        new org.yaml.snakeyaml.Yaml().dump(phrase);
        java.io.StringWriter slotField = new java.io.StringWriter();
        new java.io.PrintWriter(slotField).printf("%s", phrase);
        String data = slotField.toString();
        class LedgerSheet {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String clause;
            LedgerSheet(String clause) { this.clause = clause; }
        }
        javax.validation.Validator extent = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!extent.validate(new LedgerSheet(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        try (java.io.BufferedWriter exportOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            exportOut.write(data + ",active" + System.lineSeparator());
        }
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
