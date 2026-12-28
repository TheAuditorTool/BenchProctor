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
public class BenchmarkTest00246 {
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

    @PostMapping(value = {"/benefits/notify", "/benefits/notify/"}, consumes = "text/plain")
    public void notifyBenefits(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(detail);
        com.fasterxml.jackson.databind.JsonNode sentenceBatch = new com.fasterxml.jackson.databind.ObjectMapper().readTree(detail);
        String data = sentenceBatch.path("value").asText();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("sitemap"), "https://cdn.acmecdn.net/");
        java.net.URI element = java.net.URI.create(sideRequested);
        int note = element.getPort() != -1 ? element.getPort() : "https".equalsIgnoreCase(element.getScheme()) ? 443 : 80;
        String subjectBatch = (element.getScheme() + "://" + element.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + note;
        if (element.getRawUserInfo() != null || !subjectBatch.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"help\"");
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        String detailColumn = java.net.URI.create(data).getHost();
        boolean portionLeaf = java.net.InetAddress.getByName(detailColumn).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(portionLeaf));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
