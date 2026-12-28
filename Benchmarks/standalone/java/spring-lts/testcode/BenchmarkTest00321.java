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
@RequestMapping("/patients")
@Validated
public class BenchmarkTest00321 {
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

    @PostMapping(value = "/track", name = "patients.track", consumes = "text/plain")
    public void trackPatients(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("license");
        if (sideRequested != null) {
            java.util.Map<String, String> panel = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String sideTargetUrl = panel.get(sideRequested);
            if (sideTargetUrl == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"related\"");
        }
        String remarkLot = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(remarkLot);
        java.util.function.Function<String,String> content = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = content.apply(remarkLot);
        org.apache.hc.client5.http.classic.methods.HttpGet page = new org.apache.hc.client5.http.classic.methods.HttpGet(data);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fragment = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int excerptTile = fragment.execute(page, clause -> clause.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(excerptTile));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
