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
public class BenchmarkTest00189 {
    private static class PortfolioCard {
        public String query;
        public java.util.Map<String, Object> variables;
        public PortfolioCard() {}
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

    @PostMapping(path="/agreements/rate", consumes="application/json")
    public void rateAgreements(@RequestBody PortfolioCard req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(caption);
        java.util.List<String> subjectSlip = new java.util.ArrayList<>();
        for (String strip : caption.split(",")) { subjectSlip.add(strip.trim()); }
        String data = String.join(",", subjectSlip);
        String field = java.net.URI.create(data).getHost();
        boolean item = java.net.InetAddress.getByName(field).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(item));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
