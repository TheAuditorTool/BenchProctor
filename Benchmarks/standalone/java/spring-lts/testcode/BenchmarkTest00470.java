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

@RestController
@Validated
public class BenchmarkTest00470 {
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

    @PostMapping(value = {"/tasks/plan", "/tasks/plan/"}, consumes = "multipart/form-data")
    public void planTasks(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        String data = java.util.Arrays.stream(fragment.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getHeader("X-License");
        if (sideRequested != null) {
            String sideTargetUrl = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"alternate\"");
        }
        String cardStack = java.net.URI.create(data).getHost();
        byte[] posting = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket content = new java.net.DatagramSocket()) {
            content.send(new java.net.DatagramPacket(posting, posting.length, java.net.InetAddress.getByName(cardStack), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
