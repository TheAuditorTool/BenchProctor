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
public class BenchmarkTest00290 {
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

    private static String regroupExtent(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    @PostMapping(value = {"/events/assign", "/events/assign/"}, consumes = "text/plain")
    public void assignEvents(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(clause);
        java.io.StringWriter subjectBlock = new java.io.StringWriter();
        new java.io.PrintWriter(subjectBlock).printf("%s", clause);
        String data = subjectBlock.toString();
        String sideRequested = request.getHeader("X-Greeting");
        if (sideRequested != null) {
            response.setHeader("X-Greeting-Length", String.valueOf(regroupExtent(sideRequested).length()));
        }
        org.owasp.html.PolicyFactory posting = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String captionItem = posting.sanitize(data);
        response.getWriter().print("<div>" + captionItem + "</div>");
    }
}
