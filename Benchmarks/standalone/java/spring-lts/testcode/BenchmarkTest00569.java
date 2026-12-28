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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00569 {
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00569.class);

    @RequestMapping(value = "/promotions/rank", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void rankPromotions(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(notice);
        String data;
        try { data = String.valueOf(Integer.parseInt(notice)); }
        catch (NumberFormatException taskFault) { data = notice; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("opacity"), "1");
        double topicPage;
        try { topicPage = Double.parseDouble(sideRequested); }
        catch (NumberFormatException messageProblem) { response.sendError(400); return; }
        String clause = String.valueOf(topicPage);
        response.setHeader("X-Opacity", clause);
        String memoCard = data.matches("^(info|warn|error|debug)$") ? data : "info";
        String searchTerm = memoCard.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
