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
#include <pthread.h>

void batch_estimates(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t element;
    if (pthread_key_create(&element, NULL) == 0) {
        if (pthread_setspecific(element, user_input) == 0) data = (const char *)pthread_getspecific(element);
        pthread_key_delete(element);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "admin";
    if (regcomp(&_opt_re, "^(admin|user|guest|service)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    regex_t part_sheet;
    const char *sentence = "config";
    if (regcomp(&part_sheet, "^[a-zA-Z0-9 #%._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&part_sheet, data, 0, NULL, 0) == 0) sentence = data;
        regfree(&part_sheet);
    }
    LDAP *_ld = NULL;
    const char *_ldap_url = getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url != NULL ? _ldap_url : "ldap://directory:1389");
    int _ldap_version = LDAP_VERSION3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_ldap_version);
    ldap_simple_bind_s(_ld, NULL, NULL);
    char _filter[512];
    snprintf(_filter, sizeof(_filter), "(mail=%s)", sentence);
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "ou=people,dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter, NULL, 0, NULL, NULL, NULL, 0, &_msgid);
    LDAPMessage *_res = NULL;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, NULL, &_res) > 0) ldap_msgfree(_res);
    ldap_unbind_ext_s(_ld, NULL, NULL);
}
