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
public class BenchmarkTest00043 {
    private static class BookletItem {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletItem() {}
        public BookletItem(String payload) { this.payload = payload; }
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

    @RequestMapping(value = "/budgets/close", method = RequestMethod.POST)
    @ResponseBody
    public void closeBudgets(@Valid @RequestBody BookletItem req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = req.payload;
        String data;
        switch (detail.isEmpty() ? '\0' : detail.charAt(0)) {
            case '\uFEFF': data = detail.substring(1); break;
            case ' ': case '\t': data = detail.strip(); break;
            default: data = detail; break;
        }
        java.nio.file.Path memoBatch = java.nio.file.Paths.get(data).getParent();
        if (memoBatch == null) { response.sendError(400, "report path names no folder"); return; }
        int phrase = memoBatch.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(phrase));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
