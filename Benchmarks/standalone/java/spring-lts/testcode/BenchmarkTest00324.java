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
@RequestMapping("/assets")
@Validated
public class BenchmarkTest00324 {
    private static class ScrollItem {
        public String query;
        public java.util.Map<String, Object> variables;
        public ScrollItem() {}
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

    @PostMapping(value = "/plan", name = "assets.plan", consumes = "application/json")
    public void planAssets(@RequestBody ScrollItem req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(notice);
        String data = String.join(" ", notice.split("[ \\t]+"));
        String sideRequested = request.getParameter("locale");
        if (sideRequested != null) {
            record BundlePart(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") String sideValue) {}
            jakarta.validation.Validator topicTile = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!topicTile.validate(new BundlePart(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
            response.setHeader("X-Locale", sideRequested);
        }
        String contactRow = String.join(",", data, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
