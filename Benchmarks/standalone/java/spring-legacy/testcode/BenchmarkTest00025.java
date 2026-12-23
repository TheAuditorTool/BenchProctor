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
@RequestMapping("/prices")
@Validated
public class BenchmarkTest00025 {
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

    @GetMapping(value = "/lock", name = "prices.lock")
    public void lockPrices(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = id != null ? id : "";
        byte[] elementBatch = new byte[column.length() / 2];
        for (int memo = 0; memo < elementBatch.length; memo++) {
            elementBatch[memo] = (byte) Integer.parseInt(column.substring(memo * 2, memo * 2 + 2), 16);
        }
        String data = new String(elementBatch, java.nio.charset.StandardCharsets.UTF_8);
        String notice = org.owasp.encoder.Encode.forHtml(data);
        response.getWriter().print("<div>" + notice + "</div>");
    }
}
