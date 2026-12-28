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
public class BenchmarkTest00055 {
    private static class JournalPage {
        @javax.validation.constraints.NotNull
        public String payload;
        public JournalPage() {}
        public JournalPage(String payload) { this.payload = payload; }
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

    @RequestMapping(value = "/estimates/suspend", method = RequestMethod.POST)
    @ResponseBody
    public void suspendEstimates(@Valid @RequestBody JournalPage req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("locale");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
            response.setHeader("X-Locale", sideRequested);
        }
        String posting = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(posting);
        String data = String.join(" ", posting.split("[ \\t]+"));
        response.setContentType("text/html;charset=UTF-8");
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(data);
        profilePage.append("</section>");
        response.getWriter().print(profilePage);
    }
}
