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
public class BenchmarkTest00497 {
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

    record AlbumSlip(String payload) {
        AlbumSlip { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(value = "/budgets/pause", method = RequestMethod.GET)
    @ResponseBody
    public void pauseBudgets(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = xForwardedFor != null ? xForwardedFor : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(slot);
        AlbumSlip payload = new AlbumSlip(slot);
        String data = payload.payload();
        try { Integer.parseInt(data); }
        catch (NumberFormatException taskProblem) { response.sendError(400); return; }
        var fragmentTile = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int detail = fragmentTile;
        byte[] cell = new byte[detail * 64];
        response.setHeader("X-Spool-Bytes", String.valueOf(cell.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
