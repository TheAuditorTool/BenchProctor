// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00216 {
    private static class PortfolioExtent {
        @javax.validation.constraints.NotNull
        public String payload;
        public PortfolioExtent() {}
        public PortfolioExtent(String payload) { this.payload = payload; }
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

    private static String regroupBlock(String v) { return v.strip(); }

    @RequestMapping(value = "/rosters/rate", method = RequestMethod.POST)
    @ResponseBody
    public void rateRosters(@Valid @RequestBody PortfolioExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        String data = regroupBlock(memo);
        int fragmentField = Integer.parseInt(data);
        java.nio.ByteBuffer draft = java.nio.ByteBuffer.allocate(fragmentField * 512);
        response.setHeader("X-Export-Capacity", String.valueOf(draft.capacity()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
