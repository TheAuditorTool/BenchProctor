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
@RequestMapping("/campaigns")
@Validated
public class BenchmarkTest00290 {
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

    @GetMapping(value = "/split", name = "campaigns.split")
    public void splitCampaigns(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(memo);
        String data = memo;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        java.util.Map<String, String> itemStrip = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String element = itemStrip.get(data);
        if (element == null) { response.sendError(400, "unknown destination"); return; }
        String row = java.net.URI.create(element).getHost();
        boolean excerptRecord = java.net.InetAddress.getByName(row).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(excerptRecord));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
