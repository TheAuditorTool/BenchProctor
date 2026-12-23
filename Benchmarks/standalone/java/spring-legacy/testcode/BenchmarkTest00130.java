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
public class BenchmarkTest00130 {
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

    @PostMapping(path="/registrations/tally", consumes="application/xml")
    public void tallyRegistrations(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(passage);
        StringBuilder stripGroup = new StringBuilder();
        stripGroup.append(passage);
        String data = stripGroup.toString();
        String sideRequested = request.getHeader("X-Parent");
        if (sideRequested != null) {
            java.net.URI listing = java.net.URI.create(sideRequested);
            int section = listing.getPort() != -1 ? listing.getPort() : "https".equalsIgnoreCase(listing.getScheme()) ? 443 : 80;
            String field = (listing.getScheme() + "://" + listing.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + section;
            if (listing.getRawUserInfo() != null || !field.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"help\"");
        }
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.sendRedirect(data);
    }
}
