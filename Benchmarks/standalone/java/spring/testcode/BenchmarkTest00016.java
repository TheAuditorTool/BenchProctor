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
public class BenchmarkTest00016 {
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

    @RequestMapping(path = {"/partners/suspend", "/partners/suspend/"}, method = RequestMethod.GET)
    public void suspendPartners(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String chunk = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(chunk);
        java.util.regex.Matcher fragmentRecord = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(chunk);
        String data = fragmentRecord.matches() ? fragmentRecord.group(1) : "";
        java.util.Date excerpt = new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0));
        if (excerpt == null) { response.sendError(400, "unreadable delivery date"); return; }
        long notice = excerpt.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(notice));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
