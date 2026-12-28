// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>

void suspend_parcels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex _opt_schema("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, _opt_schema)) std::cout << "operator: " << _opt << std::endl;
    static const std::regex sheet("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, sheet)) return;
    std::string remark_entry = data;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + remark_entry + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
}

int main(int argc, char **argv)
{
    suspend_parcels(argc, argv);
    return 0;
}
