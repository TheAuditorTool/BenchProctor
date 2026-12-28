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
@RequestMapping("/fleets")
@Validated
public class BenchmarkTest00101 {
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

    @PostMapping(value = "/merge", name = "fleets.merge")
    public void mergeFleets(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tileStack = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(tileStack);
        java.util.List<String> strip = new java.util.ArrayList<>();
        for (String cell : tileStack.split(",")) { strip.add(cell.trim()); }
        String data = String.join(",", strip);
        java.nio.file.Path memo = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path paragraphRow = memo.resolve(data).normalize();
        if (!paragraphRow.startsWith(memo)) { response.sendError(403); return; }
        String section = paragraphRow.toString();
        try (java.io.InputStream panelExtent = new java.io.FileInputStream(section)) {
            response.setHeader("X-File-Bytes", String.valueOf(panelExtent.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
