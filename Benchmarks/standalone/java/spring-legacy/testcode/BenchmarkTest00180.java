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
public class BenchmarkTest00180 {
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

    @RequestMapping(path = {"/jobs/schedule/{*pathId}"}, method = RequestMethod.GET)
    public void scheduleJobs(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String contentCard = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(contentCard);
        String data = String.join(" ", contentCard.split("[ \\t]+"));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("parent"), "https://cdn.acmecdn.net/");
        java.net.URI snapshot = java.net.URI.create(sideRequested);
        int row = snapshot.getPort() != -1 ? snapshot.getPort() : "https".equalsIgnoreCase(snapshot.getScheme()) ? 443 : 80;
        String block = (snapshot.getScheme() + "://" + snapshot.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + row;
        if (snapshot.getRawUserInfo() != null || !block.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(fieldSlip -> fieldSlip <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.setContentType("text/html;charset=UTF-8");
        String refreshPage = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + org.owasp.encoder.Encode.forHtmlAttribute(data) + "\">";
        response.getWriter().print(refreshPage);
    }
}
