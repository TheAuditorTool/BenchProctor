// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00005 {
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

    @RequestMapping(value = "/balances/approve", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void approveBalances(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = file != null ? file.getOriginalFilename() : "";
        java.util.Map<String, String> subjectBlock = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        subjectBlock.putAll(java.util.Map.of("value", extent));
        String data = subjectBlock.get("value");
        java.security.MessageDigest sentence = new org.bouncycastle.jcajce.provider.digest.Blake2b.Blake2b256();
        java.security.DigestInputStream topic = new java.security.DigestInputStream(new java.io.ByteArrayInputStream(data.getBytes(java.nio.charset.StandardCharsets.UTF_8)), sentence);
        topic.transferTo(java.io.OutputStream.nullOutputStream());
        response.setHeader("X-Content-Digest", java.util.Base64.getEncoder().encodeToString(sentence.digest()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
