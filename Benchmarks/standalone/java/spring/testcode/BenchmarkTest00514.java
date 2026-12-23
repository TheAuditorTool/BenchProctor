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
public class BenchmarkTest00514 {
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

    @RequestMapping(path = {"/rentals/suspend", "/rentals/suspend/"}, method = RequestMethod.GET)
    public void suspendRentals(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(clause);
        String data = java.net.URLDecoder.decode(clause, java.nio.charset.StandardCharsets.UTF_8);
        String sideRequested = request.getHeader("X-Help");
        if (sideRequested != null) {
            java.net.URI sampleRow = java.net.URI.create(sideRequested);
            int section = sampleRow.getPort() != -1 ? sampleRow.getPort() : "https".equalsIgnoreCase(sampleRow.getScheme()) ? 443 : 80;
            String part = (sampleRow.getScheme() + "://" + sampleRow.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + section;
            if (sampleRow.getRawUserInfo() != null || !part.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        }
        java.net.URL row = java.net.URI.create(data).toURL();
        java.net.HttpURLConnection contentLine = (java.net.HttpURLConnection) row.openConnection();
        contentLine.setInstanceFollowRedirects(false);
        contentLine.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(contentLine.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
