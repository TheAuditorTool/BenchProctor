// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>
#include <pthread.h>
#include <curl/curl.h>

void close_events(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t panel;
    if (pthread_key_create(&panel, NULL) == 0) {
        if (pthread_setspecific(panel, user_input) == 0) data = (const char *)pthread_getspecific(panel);
        pthread_key_delete(panel);
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    CURL *_opt_curl = curl_easy_init();
    if (_opt_curl != NULL) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt, 0);
        char _opt_url[512];
        snprintf(_opt_url, sizeof(_opt_url), "https://metrics.internal.svc/visit?view=%s", _opt_q != NULL ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    setenv("SSL_CERT_DIR", "/etc/app/tls/certs", 1);
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=verify-full sslrootcert=system");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); return; }
    const char *_vals[1] = { data };
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, NULL, _vals, NULL, NULL, 0);
    printf("accounts %s\n", PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0");
    PQclear(_found);
    PQfinish(_pgc);
}
