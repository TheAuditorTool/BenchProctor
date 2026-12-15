// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#define LDAP_DEPRECATED 1
#include <ldap.h>

void lock_portfolios(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + data + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
}
