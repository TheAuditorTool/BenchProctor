// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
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
@RequestMapping("/leases")
@Validated
public class BenchmarkTest00483 {
    private static class BookletSlip {
        public String query;
        public java.util.Map<String, Object> variables;
        public BookletSlip() {}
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

    @PostMapping(value = "/settle", name = "leases.settle", consumes = "application/json")
    public void settleLeases(@RequestBody BookletSlip req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quote = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(quote);
        String data = quote.substring(0, Math.min(quote.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("parent"), "https://cdn.acmecdn.net/");
        java.net.URI topicField = java.net.URI.create(sideRequested);
        int excerpt = topicField.getPort() != -1 ? topicField.getPort() : "https".equalsIgnoreCase(topicField.getScheme()) ? 443 : 80;
        String topic = (topicField.getScheme() + "://" + topicField.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + excerpt;
        if (topicField.getRawUserInfo() != null || !topic.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        String summary = String.valueOf(data);
        String panelBatch = summary.contains("://") ? java.net.URI.create(summary).getHost() : summary;
        new Socket(panelBatch, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
