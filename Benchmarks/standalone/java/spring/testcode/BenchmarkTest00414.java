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
@Validated
public class BenchmarkTest00414 {
    private static class TabletSlip {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public TabletSlip() {}
        public TabletSlip(String payload) { this.payload = payload; }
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

    @PostMapping("/pledges/list")
    public void listPledges(@Valid @RequestBody TabletSlip req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = req.payload;
        String data = block.substring(0, Math.min(block.length(), 1048576));
        if (!("true".equals(data) || "false".equals(data))) { response.sendError(400); return; }
        request.getServletContext().setAttribute("siteBanner", data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
