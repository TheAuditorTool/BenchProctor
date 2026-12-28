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
public class BenchmarkTest00318 {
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

    @RequestMapping(value = "/badges/rate", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void rateBadges(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = file != null ? file.getOriginalFilename() : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(item);
        java.util.regex.Matcher entryExtent = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(item);
        String data = entryExtent.matches() ? entryExtent.group(1) : "";
        java.util.Map<String, String> subject = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String draft = subject.get(data);
        if (draft == null) { response.sendError(400, "unknown destination"); return; }
        String refreshTarget = draft.replaceAll("[\r\n]", "");
        response.setContentType("text/html;charset=UTF-8");
        response.addHeader("Refresh", "0; url=" + refreshTarget);
        response.getWriter().print("<!doctype html><p>Signing you out</p>");
    }
}
