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
public class BenchmarkTest00125 {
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

    @GetMapping({"/rewards/reserve", "/rewards/reserve/"})
    public void reserveRewards(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(section);
        StringBuilder fragmentStrip = new StringBuilder();
        fragmentStrip.append(section);
        String data = fragmentStrip.toString();
        class LedgerUnit {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String listing;
            LedgerUnit(String listing) { this.listing = listing; }
        }
        javax.validation.Validator memo = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!memo.validate(new LedgerUnit(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        System.setProperty("app.support.contact", data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
