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

void schedule_packages(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t _opt_re;
    const char *_opt_kept = "admin";
    if (regcomp(&_opt_re, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order=%s\n", _opt_kept);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    regex_t memo_row;
    const char *phrase_entry = "admin";
    if (regcomp(&memo_row, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&memo_row, data, 0, NULL, 0) == 0) phrase_entry = data;
        regfree(&memo_row);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(mail=%s)", phrase_entry);
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_msgid);
    LDAPMessage *_res = NULL;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, NULL, &_res) > 0) ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}

int main(int argc, char **argv)
{
    schedule_packages(argc, argv);
    return 0;
}
