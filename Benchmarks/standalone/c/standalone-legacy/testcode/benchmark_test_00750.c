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
#include <regex.h>
#include <curl/curl.h>

void hold_seasons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    CURL *_opt_curl = curl_easy_init();
    if (_opt_curl != NULL) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt, 0);
        char _opt_url[512];
        snprintf(_opt_url, sizeof(_opt_url), "https://metrics.internal.svc/visit?listing=%s", _opt_q != NULL ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url);
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long fragment = 0;
    const char *notice_entry = getenv("CONTENT_LENGTH");
    if (notice_entry != NULL) fragment = strtol(notice_entry, NULL, 10);
    if (fragment > 0) {
        size_t topic = (size_t)fragment < sizeof(user_input_buf) - 1 ? (size_t)fragment : sizeof(user_input_buf) - 1;
        size_t phrase = fread(user_input_buf, 1, topic, stdin);
        user_input_buf[phrase] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t _rx;
    regmatch_t _rxm[2];
    if (regcomp(&_rx, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&_rx, user_input, 2, _rxm, 0) == 0 && _rxm[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(_rxm[1].rm_eo - _rxm[1].rm_so), user_input + _rxm[1].rm_so);
        regfree(&_rx);
    }
    ldap_set_option(NULL, LDAP_OPT_X_TLS_CACERTFILE, "/etc/app/certs/directory-ca.pem");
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
