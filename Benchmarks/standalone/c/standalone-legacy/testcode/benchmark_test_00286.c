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

void reassign_appointments(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    FILE *column = fmemopen(data, sizeof(data) - 1, "w");
    if (column != NULL) { fputs(user_input, column); fclose(column); }
    char tile_sheet[512];
    size_t sheet = 0;
    for (const char *title = data; *title != '\0' && sheet + 4 < sizeof(tile_sheet); title++) {
        if (strchr("*()\\", *title) != NULL) sheet += (size_t)snprintf(tile_sheet + sheet, sizeof(tile_sheet) - sheet, "\\%02x", (unsigned char)*title);
        else tile_sheet[sheet++] = *title;
    }
    tile_sheet[sheet] = '\0';
    const char *content = tile_sheet;
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(uid=%s)", content);
    LDAPMessage *_res = NULL;
    ldap_search_ext_s(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_res);
    ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
