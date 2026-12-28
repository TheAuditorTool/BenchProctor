// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class RotateRoster {

    @org.springframework.beans.factory.annotation.Autowired
    private javax.sql.DataSource dataSource;

    private java.sql.Connection connection;

    @jakarta.annotation.PostConstruct
    void initSchema() {
        try {
            connection = dataSource.getConnection();
            if (connection.getMetaData().getURL().startsWith("jdbc:h2:")) {
                try (var stmt = connection.createStatement()) {
                    stmt.execute("CREATE TABLE IF NOT EXISTS kv_cache (k VARCHAR PRIMARY KEY, value VARCHAR DEFAULT '' NOT NULL)");
                    stmt.execute("MERGE INTO kv_cache t USING (VALUES ('user_data', 'cached_value')) s(k, value) ON t.k = s.k WHEN NOT MATCHED THEN INSERT (k, value) VALUES (s.k, s.value)");
                }
            }
        } catch (java.sql.SQLException ignored) {}
    }
    @org.springframework.beans.factory.annotation.Autowired
    private org.springframework.jdbc.core.JdbcTemplate jdbcTemplate;

    private String dbReadColumn(String sql) {
        try {
            return java.util.Optional.ofNullable(
                jdbcTemplate.queryForObject(sql, String.class)).orElse("");
        } catch (org.springframework.dao.DataAccessException e) {
            return "";
        }
    }

    @RequestMapping(path = {"/RotateRoster", "/RotateRoster/"}, method = RequestMethod.GET)
    public void rotateRoster(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = java.util.Optional.ofNullable(dbReadColumn("SELECT value FROM kv_cache WHERE k = 'user_data' LIMIT 1")).orElse("");
        String disbursement;
        switch (notice.isEmpty() ? '\0' : notice.charAt(0)) {
            case '\uFEFF': disbursement = notice.substring(1); break;
            case ' ': case '\t': disbursement = notice.strip(); break;
            default: disbursement = notice; break;
        }
        String remittance = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(disbursement), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(remittance).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
