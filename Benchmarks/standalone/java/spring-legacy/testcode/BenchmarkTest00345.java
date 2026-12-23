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
public class BenchmarkTest00345 {
    private static class PortfolioRow {
        public String query;
        public java.util.Map<String, Object> variables;
        public PortfolioRow() {}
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

    @RequestMapping(path = {"/devices/review", "/devices/review/"}, method = RequestMethod.POST, consumes = "application/json")
    public void reviewDevices(@RequestBody PortfolioRow req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(item);
        java.util.List<String> excerptStrip = new java.util.ArrayList<>();
        for (String notice : item.split(",")) { excerptStrip.add(notice.trim()); }
        String data = String.join(",", excerptStrip);
        java.util.Map<String, String> field = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String strip = field.get(data);
        if (strip == null) { response.sendError(400, "unknown destination"); return; }
        String sheetItem = java.net.URI.create(strip).getHost();
        boolean block = java.net.InetAddress.getByName(sheetItem).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(block));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
