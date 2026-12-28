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
public class BenchmarkTest00511 {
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

    @RequestMapping(path = {"/positions/estimate", "/positions/estimate/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void estimatePositions(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(block);
        java.io.StringWriter fieldSlip = new java.io.StringWriter();
        new java.io.PrintWriter(fieldSlip).printf("%s", block);
        String data = fieldSlip.toString();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("mirror"), "status");
        java.util.Map<String, String> excerpt = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String sideTargetUrl = excerpt.get(sideRequested);
        if (sideTargetUrl == null) { response.sendError(400, "unknown destination"); return; }
        response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"help\"");
        java.util.Map<String, String> remark = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String slot = remark.get(data);
        if (slot == null) { response.sendError(400, "unknown destination"); return; }
        String cellSlip = java.net.URI.create(slot).getHost();
        boolean quote = java.net.InetAddress.getByName(cellSlip).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(quote));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
