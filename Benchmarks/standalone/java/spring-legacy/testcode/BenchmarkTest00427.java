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
public class BenchmarkTest00427 {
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

    @GetMapping({"/credits/archive", "/credits/archive/"})
    public void archiveCredits(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(summary);
        String data;
        switch (summary.isEmpty() ? '\0' : summary.charAt(0)) {
            case '\uFEFF': data = summary.substring(1); break;
            case ' ': case '\t': data = summary.strip(); break;
            default: data = summary; break;
        }
        org.yaml.snakeyaml.LoaderOptions headingLine = new org.yaml.snakeyaml.LoaderOptions();
        headingLine.setTagInspector(fragment -> true);
        org.yaml.snakeyaml.Yaml block = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(headingLine));
        int item = 0;
        for (Object stripColumn : block.loadAll(data)) { if (stripColumn != null) item++; }
        response.setHeader("X-Documents", String.valueOf(item));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
