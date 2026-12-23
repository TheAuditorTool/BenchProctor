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
@RequestMapping("/lots")
@Validated
public class BenchmarkTest00295 {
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

    @PostMapping(value = "/unlock", name = "lots.unlock", consumes = "multipart/form-data")
    public void unlockLots(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String uploadContent = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(uploadContent);
        java.util.List<String> panel = new java.util.ArrayList<>();
        for (String pageLeaf : uploadContent.split(",")) { panel.add(pageLeaf.trim()); }
        String data = String.join(",", panel);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-License"), "index");
        String sideTargetUrl = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"help\"");
        String card = java.net.URI.create(data).getHost();
        byte[] text = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket listing = new java.net.DatagramSocket()) {
            listing.send(new java.net.DatagramPacket(text, text.length, java.net.InetAddress.getByName(card), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
