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
public class BenchmarkTest00166 {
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

    @RequestMapping(path = {"/invoices/restore", "/invoices/restore/"}, method = RequestMethod.GET)
    public void restoreInvoices(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("headline"), "Overview");
        org.owasp.html.PolicyFactory sample = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String snapshotSheet = sample.sanitize(sideRequested);
        response.setHeader("X-Headline-Length", String.valueOf(snapshotSheet.length()));
        String memoCard = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(memoCard);
        String data;
        if (memoCard.length() > 65536) { data = memoCard.substring(0, 65536); }
        else { data = memoCard; }
        String remarkLeaf = data.matches("^(plain|markdown|html|text)$") ? data : "plain";
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + remarkLeaf + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
