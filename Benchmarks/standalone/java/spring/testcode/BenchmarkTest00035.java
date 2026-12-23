// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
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
public class BenchmarkTest00035 {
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

    @RequestMapping(value = "/workorders/confirm", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void confirmWorkorders(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = file != null ? file.getOriginalFilename() : "";
        java.util.regex.Matcher rowUnit = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(column);
        String data = rowUnit.matches() ? rowUnit.group(1) : "";
        byte[] posting = java.util.Base64.getDecoder().decode(data);
        try (ObjectInputStream panel = new ObjectInputStream(new java.io.ByteArrayInputStream(posting))) {
            Object noteStack = panel.readObject();
            response.setHeader("X-Deserialized-Class", noteStack != null ? noteStack.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
