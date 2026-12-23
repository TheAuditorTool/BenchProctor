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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00014 {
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

    record DossierField(String payload) {
        DossierField { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(value = "/portfolios/reconcile", method = RequestMethod.POST)
    @ResponseBody
    public void reconcilePortfolios(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sample = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(sample);
        DossierField payload = new DossierField(sample);
        String data = payload.payload();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Mirror"), "home");
        java.util.Map<String, String> sheetPiece = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String quote = sheetPiece.get(sideRequested);
        if (quote == null) { response.sendError(400, "unknown destination"); return; }
        response.addHeader("Link", "<" + quote + ">; rel=\"related\"");
        new org.springframework.web.servlet.view.RedirectView(data).render(java.util.Map.of(), request, response);
    }
}
