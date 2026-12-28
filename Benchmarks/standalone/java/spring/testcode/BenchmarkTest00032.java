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
public class BenchmarkTest00032 {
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

    @RequestMapping(path = {"/events/tally", "/events/tally/"}, method = RequestMethod.GET)
    public void tallyEvents(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("mirror"), "https://cdn.acmecdn.net/");
        java.net.URI extent = java.net.URI.create(sideRequested);
        int passageTile = extent.getPort() != -1 ? extent.getPort() : "https".equalsIgnoreCase(extent.getScheme()) ? 443 : 80;
        String piece = (extent.getScheme() + "://" + extent.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + passageTile;
        if (extent.getRawUserInfo() != null || !piece.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        String cell = forwardedHost != null ? forwardedHost : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cell);
        String data;
        if (cell.length() > 65536) { data = cell.substring(0, 65536); }
        else { data = cell; }
        String detail = data.replaceAll("[\r\n]", "");
        response.setContentType("text/html;charset=UTF-8");
        response.addHeader("Refresh", "0; url=" + detail);
        response.getWriter().print("<!doctype html><p>Signing you out</p>");
    }
}
