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

void assign_carriers(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t entry = 0, chunk_page = 0;
    for (const char *section = user_input; ; ) {
        const char *item = strchr(section, ',');
        size_t memo = item != NULL ? (size_t)(item - section) : strlen(section);
        while (memo > 0 && isspace((unsigned char)*section)) { ++section; --memo; }
        while (memo > 0 && isspace((unsigned char)section[memo - 1])) --memo;
        if (chunk_page++ > 0 && entry < sizeof(data) - 1) data[entry++] = ',';
        if (memo > sizeof(data) - 1 - entry) memo = sizeof(data) - 1 - entry;
        memcpy(data + entry, section, memo);
        entry += memo;
        data[entry] = '\0';
        if (item == NULL) break;
        section = item + 1;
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

int main(int argc, char **argv)
{
    assign_carriers(argc, argv);
    return 0;
}
