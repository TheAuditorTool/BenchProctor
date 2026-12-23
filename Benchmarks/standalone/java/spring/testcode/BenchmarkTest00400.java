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
@RequestMapping("/receipts")
@Validated
public class BenchmarkTest00400 {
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

    @PostMapping(value = "/unlock", name = "receipts.unlock", consumes = "application/xml")
    public void unlockReceipts(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = xmlBody;
        java.util.regex.Matcher sheetSlip = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(column);
        String data = sheetSlip.matches() ? sheetSlip.group(1) : "";
        String listing = org.apache.commons.codec.digest.DigestUtils.sha1Hex(data);
        response.setHeader("X-Hash", listing);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
