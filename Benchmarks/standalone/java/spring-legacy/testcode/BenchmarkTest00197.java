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
@RequestMapping("/branches")
@Validated
public class BenchmarkTest00197 {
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

    @GetMapping(value = "/restore", name = "branches.restore")
    public void restoreBranches(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = accept != null ? accept : "";
        String data = java.util.Optional.ofNullable(column).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> column);
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(data);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
