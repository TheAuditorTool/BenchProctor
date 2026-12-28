// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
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
@RequestMapping("/timesheets")
@Validated
public class BenchmarkTest00157 {
    private static class BookletLot {
        public String query;
        public java.util.Map<String, Object> variables;
        public BookletLot() {}
    }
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

    @PostMapping(value = "/extend", name = "timesheets.extend", consumes = "application/json")
    public void extendTimesheets(@RequestBody BookletLot req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(block);
        String data = block.substring(0, Math.min(block.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("parent"), "https://cdn.acmecdn.net/");
        java.net.URI rowStack = java.net.URI.create(sideRequested);
        int summary = rowStack.getPort() != -1 ? rowStack.getPort() : "https".equalsIgnoreCase(rowStack.getScheme()) ? 443 : 80;
        String topic = (rowStack.getScheme() + "://" + rowStack.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + summary;
        if (rowStack.getRawUserInfo() != null || !topic.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        String quote = String.valueOf(data);
        String excerptPiece = quote.contains("://") ? java.net.URI.create(quote).getHost() : quote;
        new Socket(excerptPiece, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
