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
public class BenchmarkTest00503 {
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

    record CasebookBlock(String payload) {
        CasebookBlock { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GetMapping({"/reservations/publish", "/reservations/publish/"})
    public void publishReservations(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        CasebookBlock payload = new CasebookBlock(section);
        String data = payload.payload();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("help"), "/");
        if (!sideRequested.startsWith("/") || sideRequested.startsWith("//") || sideRequested.indexOf('\\') >= 0 || sideRequested.chars().anyMatch(noticeSheet -> noticeSheet <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"help\"");
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        new org.springframework.web.servlet.view.RedirectView(data).render(java.util.Map.of(), request, response);
    }
}
