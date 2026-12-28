// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00085 {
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

    @GetMapping("/bookings/hold")
    public void holdBookings(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("division"), "sales");
        StringBuilder extent = new StringBuilder();
        for (char subjectBlock : sideRequested.toCharArray()) {
            if (",+\"\\<>;=# ".indexOf(subjectBlock) >= 0) extent.append(String.format("\\%02x", (int) subjectBlock));
            else extent.append(subjectBlock);
        }
        String pieceEntry = extent.toString();
        response.setHeader("X-Division-Length", String.valueOf(pieceEntry.length()));
        String acceptValue = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(acceptValue);
        java.util.Map.Entry<String, Boolean> stripEntry = acceptValue.startsWith("\uFEFF") ? java.util.Map.entry(acceptValue.substring(1), true) : java.util.Map.entry(acceptValue, false);
        String data = stripEntry.getValue() ? stripEntry.getKey().strip() : stripEntry.getKey();
        StringBuilder recordPiece = new StringBuilder();
        for (char passageStack : data.toCharArray()) {
            if (",+\"\\<>;=# ".indexOf(passageStack) >= 0) recordPiece.append(String.format("\\%02x", (int) passageStack));
            else recordPiece.append(passageStack);
        }
        String rowPiece = recordPiece.toString();
        String serviceDn = System.getenv("LDAP_BIND_DN");
        java.nio.file.Path bindSecret = java.nio.file.Paths.get("/run/secrets/ldap_bind_password");
        String servicePassword = java.nio.file.Files.isReadable(bindSecret) ? java.nio.file.Files.readString(bindSecret, java.nio.charset.StandardCharsets.UTF_8).strip() : "";
        if (serviceDn == null || serviceDn.isEmpty() || servicePassword.isEmpty()) { response.sendError(503); return; }
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        env.put(javax.naming.Context.SECURITY_AUTHENTICATION, "simple");
        env.put(javax.naming.Context.SECURITY_PRINCIPAL, serviceDn);
        env.put(javax.naming.Context.SECURITY_CREDENTIALS, servicePassword);
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.directory.ModificationItem[] reviewMark = { new javax.naming.directory.ModificationItem(javax.naming.directory.DirContext.REPLACE_ATTRIBUTE, new javax.naming.directory.BasicAttribute("description", "reviewed")) };
            ctx.modifyAttributes("uid=" + rowPiece + ",ou=people,dc=example,dc=com", reviewMark);
        } finally { ctx.close(); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
