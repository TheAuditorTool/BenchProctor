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
@RequestMapping("/workorders")
@Validated
public class BenchmarkTest00519 {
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

    @GetMapping(value = "/archive", name = "workorders.archive")
    public void archiveWorkorders(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = id != null ? id : "";
        String data = String.format("%.65536s", content);
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(cardPanel -> cardPanel <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        String block = data.replaceAll("[\r\n]", "");
        response.setContentType("text/html;charset=UTF-8");
        response.addHeader("Refresh", "0; url=" + block);
        response.getWriter().print("<!doctype html><p>Signing you out</p>");
    }
}
