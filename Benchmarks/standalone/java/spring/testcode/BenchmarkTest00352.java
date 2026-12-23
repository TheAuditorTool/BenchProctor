// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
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
public class BenchmarkTest00352 {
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

    @GetMapping("/receipts/cancel")
    public void cancelReceipts(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sheet = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sheet);
        java.util.regex.Matcher fragmentRecord = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(sheet);
        String data = fragmentRecord.matches() ? fragmentRecord.group(1) : "";
        String sideRequested = request.getParameter("byline");
        if (sideRequested != null) {
            String block = sideRequested;
            if (!block.isEmpty() && "=+-@\t\r".indexOf(block.charAt(0)) >= 0) { block = "'" + block; }
            block = "\"" + block.replace("\"", "\"\"") + "\"";
            response.setHeader("X-Byline-Length", String.valueOf(block.length()));
        }
        if (!data.matches("^[a-zA-Z0-9 _.#%]+$")) { response.sendError(400); return; }
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(data + ",data\n");
    }
}
