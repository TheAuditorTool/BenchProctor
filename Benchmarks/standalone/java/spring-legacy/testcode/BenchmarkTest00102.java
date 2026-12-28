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
@RequestMapping("/carriers")
@Validated
public class BenchmarkTest00102 {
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

    @GetMapping(value = "/approve", name = "carriers.approve")
    public void approveCarriers(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Mirror");
        if (sideRequested != null) {
            java.util.Map<String, String> block = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String sideTargetUrl = block.get(sideRequested);
            if (sideTargetUrl == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"alternate\"");
        }
        String chunkLine = origin != null ? origin : "";
        java.util.regex.Matcher excerpt = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(chunkLine);
        String data = excerpt.matches() ? excerpt.group(1) : "";
        String summary = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet quote = new org.apache.hc.client5.http.classic.methods.HttpGet(summary);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient cellPanel = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int quotePart = cellPanel.execute(quote, noteLeaf -> noteLeaf.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(quotePart));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
