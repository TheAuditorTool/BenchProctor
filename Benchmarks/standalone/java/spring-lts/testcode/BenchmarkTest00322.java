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
@RequestMapping("/shifts")
@Validated
public class BenchmarkTest00322 {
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

    @GetMapping(value = "/approve", name = "shifts.approve")
    public void approveShifts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String itemPanel = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(itemPanel);
        java.io.StringWriter card = new java.io.StringWriter();
        new java.io.PrintWriter(card).printf("%s", itemPanel);
        String data = card.toString();
        record BundleItem(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") String subject) {}
        jakarta.validation.Validator topicUnit = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!topicUnit.validate(new BundleItem(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        request.getServletContext().setAttribute("siteBanner", data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
