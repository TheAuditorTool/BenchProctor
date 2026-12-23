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
public class BenchmarkTest00481 {
    private static class ScrollExtent {
        public String query;
        public java.util.Map<String, Object> variables;
        public ScrollExtent() {}
    }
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

    @PostMapping(value = {"/prices/finalize", "/prices/finalize/"}, consumes = "application/json")
    public void finalizePrices(@RequestBody ScrollExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String posting = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(posting);
        String data = String.join(" ", posting.split("[ \\t]+"));
        String sideRequested = request.getParameter("locale");
        if (sideRequested != null) {
            record AlbumPanel(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") String sideValue) {}
            jakarta.validation.Validator itemSlip = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!itemSlip.validate(new AlbumPanel(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
            response.setHeader("X-Locale", sideRequested);
        }
        String subject = data.matches("^(public|internal|confidential|restricted)$") ? data : "public";
        String contactRow = String.join(",", subject, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
