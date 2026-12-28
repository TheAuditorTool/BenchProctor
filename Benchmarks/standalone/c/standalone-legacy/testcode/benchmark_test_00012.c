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

void assign_guests(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_esc[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 4 < sizeof(_opt_esc); _opt_c++) {
        if (strchr("*()\\", *_opt_c) != NULL) _opt_w += (size_t)snprintf(_opt_esc + _opt_w, sizeof(_opt_esc) - _opt_w, "\\%02x", (unsigned char)*_opt_c);
        else _opt_esc[_opt_w++] = *_opt_c;
    }
    _opt_esc[_opt_w] = '\0';
    printf("showing locale (l=%s)\n", _opt_esc);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    char listing[512];
    size_t snapshot_unit = 0;
    for (const char *card = data; *card != '\0' && snapshot_unit + 4 < sizeof(listing); card++) {
        if (strchr("*()\\", *card) != NULL) snapshot_unit += (size_t)snprintf(listing + snapshot_unit, sizeof(listing) - snapshot_unit, "\\%02x", (unsigned char)*card);
        else listing[snapshot_unit++] = *card;
    }
    listing[snapshot_unit] = '\0';
    const char *row_item = listing;
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(mail=%s)", row_item);
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_msgid);
    LDAPMessage *_res = NULL;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, NULL, &_res) > 0) ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    assign_guests(argc, argv);
    return 0;
}
