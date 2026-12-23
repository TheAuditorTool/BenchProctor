// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00378 {
    private static class ScrollPiece {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ScrollPiece() {}
        public ScrollPiece(String payload) { this.payload = payload; }
    }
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

    private static String convertPart(String v) { return v.strip(); }

    @RequestMapping(value = "/units/restore", method = RequestMethod.POST)
    @ResponseBody
    public void restoreUnits(@Valid @RequestBody ScrollPiece req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(paragraph);
        String data = convertPart(paragraph);
        int sheetPart = Integer.parseInt(data);
        java.nio.ByteBuffer cell = java.nio.ByteBuffer.allocate(sheetPart * 512);
        response.setHeader("X-Export-Capacity", String.valueOf(cell.capacity()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
