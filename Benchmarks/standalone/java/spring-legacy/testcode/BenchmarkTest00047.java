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
public class BenchmarkTest00047 {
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

    private static String regroupTile(String v) { return v.strip(); }

    @PostMapping("/categories/review")
    public void reviewCategories(@javax.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("parent");
        if (sideRequested != null) {
            java.net.URI tileLot = java.net.URI.create(sideRequested);
            int passage = tileLot.getPort() != -1 ? tileLot.getPort() : "https".equalsIgnoreCase(tileLot.getScheme()) ? 443 : 80;
            String column = (tileLot.getScheme() + "://" + tileLot.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + passage;
            if (tileLot.getRawUserInfo() != null || !column.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        }
        String tagValue = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        String data = regroupTile(tagValue);
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(listing -> listing <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", data);
    }
}
