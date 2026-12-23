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
public class BenchmarkTest00562 {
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

    @RequestMapping(path = {"/returns/unlock", "/returns/unlock/"}, method = RequestMethod.GET)
    public void unlockReturns(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("license"), "https://cdn.acmecdn.net/");
        java.net.URI paragraph = java.net.URI.create(sideRequested);
        int excerptBatch = paragraph.getPort() != -1 ? paragraph.getPort() : "https".equalsIgnoreCase(paragraph.getScheme()) ? 443 : 80;
        String extent = (paragraph.getScheme() + "://" + paragraph.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + excerptBatch;
        if (paragraph.getRawUserInfo() != null || !extent.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        String block = xCustomHeader != null ? xCustomHeader : "";
        java.util.function.Function<String,String> part = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = part.apply(block);
        java.util.Map<String, String> pageLeaf = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String caption = pageLeaf.get(data);
        if (caption == null) { response.sendError(400, "unknown destination"); return; }
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", caption);
    }
}
