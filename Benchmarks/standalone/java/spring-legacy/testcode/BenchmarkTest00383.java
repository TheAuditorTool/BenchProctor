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
public class BenchmarkTest00383 {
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

    @RequestMapping(path = {"/itineraries/price", "/itineraries/price/"}, method = RequestMethod.GET)
    public void priceItineraries(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Mirror");
        if (sideRequested != null) {
            java.util.Map<String, String> quote = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String sideTargetUrl = quote.get(sideRequested);
            if (sideTargetUrl == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"alternate\"");
        }
        String entryLeaf = origin != null ? origin : "";
        java.util.regex.Matcher slot = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(entryLeaf);
        String data = slot.matches() ? slot.group(1) : "";
        org.apache.hc.client5.http.classic.methods.HttpGet topic = new org.apache.hc.client5.http.classic.methods.HttpGet(data);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient excerpt = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int outlineEntry = excerpt.execute(topic, block -> block.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(outlineEntry));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
