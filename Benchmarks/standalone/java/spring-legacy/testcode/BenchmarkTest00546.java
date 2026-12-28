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
@RequestMapping("/drivers")
@Validated
public class BenchmarkTest00546 {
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

    @PostMapping(value = "/detail", name = "drivers.detail", consumes = "multipart/form-data")
    public void detailDrivers(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headingRow = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(headingRow);
        String data = headingRow.isEmpty() ? "default" : headingRow;
        class JournalLine {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String sentence;
            JournalLine(String sentence) { this.sentence = sentence; }
        }
        javax.validation.Validator sheet = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!sheet.validate(new JournalLine(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        java.util.Map<String, Object> cardLine = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (cardLine == null) {
            cardLine = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", cardLine);
        }
        cardLine.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
