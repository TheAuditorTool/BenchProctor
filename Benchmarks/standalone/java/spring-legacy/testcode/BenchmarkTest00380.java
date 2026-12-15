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
@RequestMapping("/orders")
@Validated
public class BenchmarkTest00380 {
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

    @GetMapping(value = "/confirm/{*pathId}", name = "orders.confirm")
    public void confirmOrders(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String pathValue = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pathValue);
        String data = java.util.Optional.ofNullable(pathValue).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> pathValue);
        java.nio.file.Path reportParent = java.util.Optional.ofNullable(java.nio.file.Paths.get(data).getParent()).orElse(java.nio.file.Paths.get("reports"));
        int reportDepth = reportParent.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(reportDepth));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
