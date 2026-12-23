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
public class BenchmarkTest00250 {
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

    @RequestMapping(value = "/tickets/split", method = RequestMethod.GET)
    @ResponseBody
    public void splitTickets(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(detail);
        java.util.Map.Entry<String, Boolean> rowStack = detail.startsWith("\uFEFF") ? java.util.Map.entry(detail.substring(1), true) : java.util.Map.entry(detail, false);
        String data = rowStack.getValue() ? rowStack.getKey().strip() : rowStack.getKey();
        int documentId = Integer.parseInt(data);
        byte[] attachment = java.nio.file.Files.readAllBytes(java.nio.file.Paths.get("/var/app/documents/" + documentId + ".pdf"));
        response.setContentType("application/pdf");
        response.getOutputStream().write(attachment);
    }
}
