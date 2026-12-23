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
@Validated
public class BenchmarkTest00462 {
    private static class ScrollPiece {
        public String query;
        public java.util.Map<String, Object> variables;
        public ScrollPiece() {}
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

    @PostMapping(path="/contracts/summarize", consumes="application/json")
    public void summarizeContracts(@RequestBody ScrollPiece req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Sitemap"), "https://cdn.acmecdn.net/");
        java.net.URI text = java.net.URI.create(sideRequested);
        int snapshotEntry = text.getPort() != -1 ? text.getPort() : "https".equalsIgnoreCase(text.getScheme()) ? 443 : 80;
        String remark = (text.getScheme() + "://" + text.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + snapshotEntry;
        if (text.getRawUserInfo() != null || !remark.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        String card = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(card);
        org.apache.hc.client5.http.classic.methods.HttpGet panel = new org.apache.hc.client5.http.classic.methods.HttpGet(card);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient sampleColumn = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int listing = sampleColumn.execute(panel, topic -> topic.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(listing));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
