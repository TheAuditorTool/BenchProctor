// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00404 {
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

    @RequestMapping(path = {"/payments/update", "/payments/update/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void updatePayments(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = file != null ? file.getOriginalFilename() : "";
        java.util.Map.Entry<String, Boolean> paragraphItem = slot.startsWith("\uFEFF") ? java.util.Map.entry(slot.substring(1), true) : java.util.Map.entry(slot, false);
        String data = paragraphItem.getValue() ? paragraphItem.getKey().strip() : paragraphItem.getKey();
        double block;
        try { block = Double.parseDouble(data); }
        catch (NumberFormatException lookupFailure) { response.sendError(400); return; }
        String outline = String.valueOf(block);
        request.getSession().setAttribute("displayName", outline);
        String passageTile = String.valueOf(request.getSession().getAttribute("displayName"));
        response.getWriter().print("{\"greetingLength\":" + passageTile.length() + "}");
    }
}
