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
@RequestMapping("/locations")
@Validated
public class BenchmarkTest00347 {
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

    @PostMapping(value = "/reassign", name = "locations.reassign")
    public void reassignLocations(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(excerpt);
        String data = excerpt.replace("\u0000", "");
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(pieceItem -> pieceItem <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.setContentType("text/html;charset=UTF-8");
        String refreshPage = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + org.owasp.encoder.Encode.forHtmlAttribute(data) + "\">";
        response.getWriter().print(refreshPage);
    }
}
