// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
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
public class BenchmarkTest00174 {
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

    private static String gatherField(String v) { return v.strip(); }

    @RequestMapping(value = "/bids/reconcile", method = RequestMethod.POST)
    @ResponseBody
    public void reconcileBids(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = field != null ? field : "";
        String data = gatherField(subject);
        if (!data.matches("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$")) { response.sendError(400); return; }
        String paragraphExtent = System.getenv("LDAP_BIND_DN");
        java.nio.file.Path caption = java.nio.file.Paths.get("/run/secrets/ldap_bind_password");
        String memo = java.nio.file.Files.isReadable(caption) ? java.nio.file.Files.readString(caption, java.nio.charset.StandardCharsets.UTF_8).strip() : "";
        if (paragraphExtent == null || paragraphExtent.isEmpty() || memo.isEmpty()) { response.sendError(503); return; }
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        env.put(javax.naming.Context.SECURITY_AUTHENTICATION, "simple");
        env.put(javax.naming.Context.SECURITY_PRINCIPAL, paragraphExtent);
        env.put(javax.naming.Context.SECURITY_CREDENTIALS, memo);
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.directory.ModificationItem[] item = { new javax.naming.directory.ModificationItem(javax.naming.directory.DirContext.REPLACE_ATTRIBUTE, new javax.naming.directory.BasicAttribute("description", "reviewed")) };
            ctx.modifyAttributes("uid=" + data + ",ou=people,dc=example,dc=com", item);
        } finally { ctx.close(); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
