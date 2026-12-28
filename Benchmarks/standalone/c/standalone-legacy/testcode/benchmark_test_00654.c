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

void settle_proposals(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *card = fmemopen(data, sizeof(data) - 1, "w");
    if (card != NULL) { fputs(user_input, card); fclose(card); }
    char field_page[512];
    size_t listing = 0;
    for (const char *field_unit = data; *field_unit != '\0' && listing + 4 < sizeof(field_page); field_unit++) {
        if (strchr(",+\"\\<>;=# ", *field_unit) != NULL) listing += (size_t)snprintf(field_page + listing, sizeof(field_page) - listing, "\\%02x", (unsigned char)*field_unit);
        else field_page[listing++] = *field_unit;
    }
    field_page[listing] = '\0';
    const char *field_leaf = field_page;
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _dn[512];
    snprintf(_dn, sizeof(_dn), "uid=%s,ou=people,dc=example,dc=com", field_leaf);
    struct berval _role = { 5, (char *)"admin" };
    int _rc = ldap_compare_ext_s(_ld, _dn, "employeeType", &_role, NULL, NULL);
    printf("%s\n", _rc == LDAP_COMPARE_TRUE ? "admin" : "user");
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    settle_proposals(argc, argv);
    return 0;
}
