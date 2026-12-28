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
public class BenchmarkTest00457 {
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

    static final class PortfolioCard {
        private final String clause;
        PortfolioCard(String clause) { this.clause = java.util.Objects.requireNonNullElse(clause, "").strip(); }
        String getPayload() { return clause; }
    }

    @RequestMapping(value = "/carts/assign", method = RequestMethod.GET)
    @ResponseBody
    public void assignCarts(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String titleUnit = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(titleUnit);
        PortfolioCard clause = new PortfolioCard(titleUnit);
        String data = clause.getPayload();
        int recordCount = Integer.parseInt(data);
        long tileRow = (long) recordCount * 512;
        if (tileRow < 0 || tileRow > Integer.MAX_VALUE) { response.sendError(422, "export too large"); return; }
        java.nio.ByteBuffer exportBuffer = java.nio.ByteBuffer.allocate((int) tileRow);
        response.setHeader("X-Export-Capacity", String.valueOf(exportBuffer.capacity()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
