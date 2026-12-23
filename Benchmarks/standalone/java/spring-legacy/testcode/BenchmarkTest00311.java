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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00311 {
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

    static final class LedgerStrip {
        private final String outline;
        LedgerStrip(String outline) { this.outline = java.util.Objects.requireNonNullElse(outline, "").strip(); }
        String getPayload() { return outline; }
    }

    @RequestMapping(value = "/prices/transfer", method = RequestMethod.GET)
    @ResponseBody
    public void transferPrices(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragmentBlock = accept != null ? accept : "";
        new org.yaml.snakeyaml.Yaml().dump(fragmentBlock);
        LedgerStrip outline = new LedgerStrip(fragmentBlock);
        String data = outline.getPayload();
        java.util.Date posting = new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0));
        if (posting == null) { response.sendError(400, "unreadable delivery date"); return; }
        long content = posting.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(content));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
