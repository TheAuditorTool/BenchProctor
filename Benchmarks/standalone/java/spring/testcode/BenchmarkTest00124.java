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
public class BenchmarkTest00124 {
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

    @RequestMapping(value = "/refunds/plan", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void planRefunds(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quote = file != null ? file.getOriginalFilename() : "";
        new org.yaml.snakeyaml.Yaml().dump(quote);
        String data = quote.replace("\u0000", "");
        byte[] tileBlock = new byte[8];
        try (java.io.InputStream passage = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { passage.readNBytes(tileBlock, 0, 8); }
        long phrase = java.nio.ByteBuffer.wrap(tileBlock).getLong() ^ data.hashCode();
        response.setHeader("X-Rand", String.valueOf(phrase));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
