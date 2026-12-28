// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
@RequestMapping("/deliveries")
@Validated
public class BenchmarkTest00460 {
    private static class TabletUnit {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public TabletUnit() {}
        public TabletUnit(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/summarize", name = "deliveries.summarize")
    public void summarizeDeliveries(@Valid @RequestBody TabletUnit req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(extent);
        String data = String.join(" ", extent.split("[ \\t]+"));
        java.util.Map<String, String> listingBlock = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String fieldUnit = listingBlock.get(data);
        if (fieldUnit == null) { response.sendError(400, "unknown destination"); return; }
        String listingSlip = fieldUnit.replaceAll("[\r\n]", "");
        response.setContentType("text/html;charset=UTF-8");
        response.addHeader("Refresh", "0; url=" + listingSlip);
        response.getWriter().print("<!doctype html><p>Signing you out</p>");
    }
}
