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
public class BenchmarkTest00344 {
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

    @RequestMapping(value = "/venues/rate", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void rateVenues(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String draft = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(draft);
        String data = draft.isEmpty() ? "default" : draft;
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(fragmentUnit -> fragmentUnit <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        String refreshTarget = data.replaceAll("[\r\n]", "");
        response.setContentType("text/html;charset=UTF-8");
        response.addHeader("Refresh", "0; url=" + refreshTarget);
        response.getWriter().print("<!doctype html><p>Signing you out</p>");
    }
}
