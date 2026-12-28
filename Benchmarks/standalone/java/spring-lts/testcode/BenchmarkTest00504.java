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
public class BenchmarkTest00504 {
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

    @GetMapping({"/memberships/show", "/memberships/show/"})
    public void showMemberships(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String title = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(title);
        String data;
        if (title.length() > 65536) { data = title.substring(0, 65536); }
        else { data = title; }
        int headingBlock = Integer.parseInt(data);
        int posting;
        try { posting = Math.multiplyExact(headingBlock, 512); }
        catch (ArithmeticException taskIssue) { response.sendError(422, "export too large"); return; }
        java.nio.ByteBuffer section = java.nio.ByteBuffer.allocate(posting);
        response.setHeader("X-Export-Capacity", String.valueOf(section.capacity()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
