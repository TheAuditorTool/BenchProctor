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

void detail_proposals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[4097];
    size_t snapshot = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, snapshot);
    data[snapshot] = '\0';
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    CURL *_opt_curl = curl_easy_init();
    if (_opt_curl != NULL) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt, 0);
        char _opt_url[512];
        snprintf(_opt_url, sizeof(_opt_url), "https://metrics.internal.svc/visit?operator=%s", _opt_q != NULL ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url);
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    ldap_set_option(NULL, LDAP_OPT_X_TLS_CACERTDIR, "/etc/app/tls/certs");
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

int main(int argc, char **argv)
{
    detail_proposals(argc, argv);
    return 0;
}
