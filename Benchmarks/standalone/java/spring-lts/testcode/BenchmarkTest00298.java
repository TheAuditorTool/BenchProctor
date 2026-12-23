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
@RequestMapping("/estimates")
@Validated
public class BenchmarkTest00298 {
    private static class ChronicleExtent {
        public String query;
        public java.util.Map<String, Object> variables;
        public ChronicleExtent() {}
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

    @PostMapping(value = "/track", name = "estimates.track", consumes = "application/json")
    public void trackEstimates(@RequestBody ChronicleExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Sitemap"), "https://cdn.acmecdn.net/");
        java.net.URI listing = java.net.URI.create(sideRequested);
        int tileLine = listing.getPort() != -1 ? listing.getPort() : "https".equalsIgnoreCase(listing.getScheme()) ? 443 : 80;
        String text = (listing.getScheme() + "://" + listing.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + tileLine;
        if (listing.getRawUserInfo() != null || !text.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        String remark = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(remark);
        java.util.Map<String, String> outlineLot = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String topic = outlineLot.get(remark);
        if (topic == null) { response.sendError(400, "unknown destination"); return; }
        org.apache.hc.client5.http.classic.methods.HttpGet card = new org.apache.hc.client5.http.classic.methods.HttpGet(topic);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient panel = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int sentenceField = panel.execute(card, sectionLot -> sectionLot.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(sentenceField));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
