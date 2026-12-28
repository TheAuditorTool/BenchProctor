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
@RequestMapping("/loans")
@Validated
public class BenchmarkTest00053 {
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

    @PostMapping(value = "/resume", name = "loans.resume", consumes = "text/plain")
    public void resumeLoans(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String topic = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(topic);
        java.io.StringWriter contentSheet = new java.io.StringWriter();
        new java.io.PrintWriter(contentSheet).printf("%s", topic);
        String data = contentSheet.toString();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("mirror"), "status");
        java.util.Map<String, String> quote = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String sideTargetUrl = quote.get(sideRequested);
        if (sideTargetUrl == null) { response.sendError(400, "unknown destination"); return; }
        response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"help\"");
        String block = java.net.URI.create(data).getHost();
        boolean summary = java.net.InetAddress.getByName(block).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(summary));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
