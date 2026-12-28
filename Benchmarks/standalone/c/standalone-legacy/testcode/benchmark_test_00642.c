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
#include <ctype.h>

void estimate_assets(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t card = 0, row_block = 0;
    for (const char *slot = user_input; ; ) {
        const char *listing = strchr(slot, ',');
        size_t excerpt = listing != NULL ? (size_t)(listing - slot) : strlen(slot);
        while (excerpt > 0 && isspace((unsigned char)*slot)) { ++slot; --excerpt; }
        while (excerpt > 0 && isspace((unsigned char)slot[excerpt - 1])) --excerpt;
        if (row_block++ > 0 && card < sizeof(data) - 1) data[card++] = ',';
        if (excerpt > sizeof(data) - 1 - card) excerpt = sizeof(data) - 1 - card;
        memcpy(data + card, slot, excerpt);
        card += excerpt;
        data[card] = '\0';
        if (listing == NULL) break;
        slot = listing + 1;
    }
    regex_t part_tile;
    const char *segment = "config";
    if (regcomp(&part_tile, "^[a-zA-Z0-9 #%()*,.=\\_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&part_tile, data, 0, NULL, 0) == 0) segment = data;
        regfree(&part_tile);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(mail=%s)", segment);
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_msgid);
    LDAPMessage *_res = NULL;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, NULL, &_res) > 0) ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    estimate_assets(argc, argv);
    return 0;
}
