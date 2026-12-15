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
@RequestMapping("/listings")
@Validated
public class BenchmarkTest00270 {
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

    @PostMapping(value = "/reserve", name = "listings.reserve")
    public void reserveListings(@javax.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagValue = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(tagValue);
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties holder = new java.util.Properties(fieldDefaults);
        if (!tagValue.isBlank()) { holder.setProperty("value", tagValue); }
        String data = holder.getProperty("value");
        class SchemaInput {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String value;
            SchemaInput(String value) { this.value = value; }
        }
        javax.validation.Validator schemaValidator = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!schemaValidator.validate(new SchemaInput(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        System.setProperty("app.support.contact", data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
