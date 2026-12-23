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
public class BenchmarkTest00066 {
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

    @GetMapping("/projects/lock")
    public void lockProjects(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(fragment);
        java.io.StringWriter subjectPanel = new java.io.StringWriter();
        new java.io.PrintWriter(subjectPanel).printf("%s", fragment);
        String data = subjectPanel.toString();
        org.yaml.snakeyaml.LoaderOptions block = new org.yaml.snakeyaml.LoaderOptions();
        block.setTagInspector(memo -> true);
        org.yaml.snakeyaml.Yaml notice = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(block));
        int noteLeaf = 0;
        for (Object item : notice.loadAll(data)) { if (item != null) noteLeaf++; }
        response.setHeader("X-Documents", String.valueOf(noteLeaf));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
