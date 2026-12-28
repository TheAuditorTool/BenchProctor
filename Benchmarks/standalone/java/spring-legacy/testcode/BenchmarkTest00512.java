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
@RequestMapping("/fleets")
@Validated
public class BenchmarkTest00512 {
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

    @GetMapping(value = "/publish/{*pathId}", name = "fleets.publish")
    public void publishFleets(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String row = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(row);
        String data = String.join(" ", row.split("[ \\t]+"));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("parent"), "https://cdn.acmecdn.net/");
        java.net.URI topicPiece = java.net.URI.create(sideRequested);
        int snapshot = topicPiece.getPort() != -1 ? topicPiece.getPort() : "https".equalsIgnoreCase(topicPiece.getScheme()) ? 443 : 80;
        String block = (topicPiece.getScheme() + "://" + topicPiece.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + snapshot;
        if (topicPiece.getRawUserInfo() != null || !block.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        response.setContentType("text/html;charset=UTF-8");
        String refreshPage = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + org.owasp.encoder.Encode.forHtmlAttribute(data) + "\">";
        response.getWriter().print(refreshPage);
    }
}
