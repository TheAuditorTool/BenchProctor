// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include <curl/curl.h>

void unlock_locations(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *element = fopen("/etc/app/config", "r");
    if (element != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), element) == NULL) user_input_buf[0] = '\0';
        fclose(element);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *column_slip = data; *column_slip; ++column_slip) if (*column_slip == '\t') *column_slip = ' ';
    const char *_opt = (argc > 1) ? argv[1] : "";
    CURL *_opt_curl = curl_easy_init();
    if (_opt_curl != NULL) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt, 0);
        char _opt_url[512];
        snprintf(_opt_url, sizeof(_opt_url), "https://metrics.internal.svc/visit?locale=%s", _opt_q != NULL ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url);
        curl_easy_setopt(_opt_curl, CURLOPT_CAINFO, "/etc/app/tls/ca.pem");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    ldap_set_option(NULL, LDAP_OPT_X_TLS_CACERTFILE, "/etc/app/tls/ca.pem");
    int _require = LDAP_OPT_X_TLS_DEMAND;
    ldap_set_option(NULL, LDAP_OPT_X_TLS_REQUIRE_CERT, &_require);
    const char *_bind_dn = getenv("LDAP_BIND_DN");
    if (_bind_dn == NULL) return;
    LDAP *_ld = NULL;
    if (ldap_initialize(&_ld, "ldaps://directory:636") != 0) return;
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    printf("%s\n", ldap_simple_bind_s(_ld, _bind_dn, data) == 0 ? "signed in" : "refused");
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
