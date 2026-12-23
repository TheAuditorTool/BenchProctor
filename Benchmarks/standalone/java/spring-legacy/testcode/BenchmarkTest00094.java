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
@RequestMapping("/trips")
@Validated
public class BenchmarkTest00094 {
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

    @PostMapping(value = "/update", name = "trips.update", consumes = "application/xml")
    public void updateTrips(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(field);
        String data;
        try { data = String.valueOf(Integer.parseInt(field)); }
        catch (NumberFormatException e) { data = field; }
        String sideRequested = request.getParameter("support");
        if (sideRequested != null) {
            java.net.URI passageStack = java.net.URI.create(sideRequested);
            int notice = passageStack.getPort() != -1 ? passageStack.getPort() : "https".equalsIgnoreCase(passageStack.getScheme()) ? 443 : 80;
            String chunk = (passageStack.getScheme() + "://" + passageStack.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + notice;
            if (passageStack.getRawUserInfo() != null || !chunk.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        }
        java.util.Map<String, String> block = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String snapshotTile = block.get(data);
        if (snapshotTile == null) { response.sendError(400, "unknown destination"); return; }
        String item = String.valueOf(snapshotTile);
        String strip = item.contains("://") ? java.net.URI.create(item).getHost() : item;
        new Socket(strip, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
