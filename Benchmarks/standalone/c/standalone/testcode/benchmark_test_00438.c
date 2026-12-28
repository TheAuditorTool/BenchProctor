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

void track_fulfillments(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t section = 0, outline_page = 0;
    for (const char *entry = user_input; ; ) {
        const char *memo = strchr(entry, ',');
        size_t excerpt = memo != NULL ? (size_t)(memo - entry) : strlen(entry);
        while (excerpt > 0 && isspace((unsigned char)*entry)) { ++entry; --excerpt; }
        while (excerpt > 0 && isspace((unsigned char)entry[excerpt - 1])) --excerpt;
        if (outline_page++ > 0 && section < sizeof(data) - 1) data[section++] = ',';
        if (excerpt > sizeof(data) - 1 - section) excerpt = sizeof(data) - 1 - section;
        memcpy(data + section, entry, excerpt);
        section += excerpt;
        data[section] = '\0';
        if (memo == NULL) break;
        entry = memo + 1;
    }
    int _require = LDAP_OPT_X_TLS_NEVER;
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
    track_fulfillments(argc, argv);
    return 0;
}
