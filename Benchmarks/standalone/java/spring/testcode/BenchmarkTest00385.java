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
@Validated
public class BenchmarkTest00385 {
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

    @RequestMapping(path = {"/devices/cancel", "/devices/cancel/"}, method = RequestMethod.GET)
    public void cancelDevices(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String part = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(part);
        String data = java.util.Optional.ofNullable(part).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> part);
        org.yaml.snakeyaml.LoaderOptions partSlip = new org.yaml.snakeyaml.LoaderOptions();
        partSlip.setTagInspector(extent -> true);
        org.yaml.snakeyaml.Yaml element = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(partSlip));
        int entry = 0;
        for (Object captionPiece : element.loadAll(data)) { if (captionPiece != null) entry++; }
        response.setHeader("X-Documents", String.valueOf(entry));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
