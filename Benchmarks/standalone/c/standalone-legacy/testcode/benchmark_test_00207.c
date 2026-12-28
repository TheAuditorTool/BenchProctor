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
#include <ctype.h>
#include <curl/curl.h>

void create_returns(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t passage = 0, clause_column = 0;
    for (const char *panel = user_input; ; ) {
        const char *text = strchr(panel, ',');
        size_t snapshot = text != NULL ? (size_t)(text - panel) : strlen(panel);
        while (snapshot > 0 && isspace((unsigned char)*panel)) { ++panel; --snapshot; }
        while (snapshot > 0 && isspace((unsigned char)panel[snapshot - 1])) --snapshot;
        if (clause_column++ > 0 && passage < sizeof(data) - 1) data[passage++] = ',';
        if (snapshot > sizeof(data) - 1 - passage) snapshot = sizeof(data) - 1 - passage;
        memcpy(data + passage, panel, snapshot);
        passage += snapshot;
        data[passage] = '\0';
        if (text == NULL) break;
        panel = text + 1;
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

int main(int argc, char **argv)
{
    create_returns(argc, argv);
    return 0;
}
