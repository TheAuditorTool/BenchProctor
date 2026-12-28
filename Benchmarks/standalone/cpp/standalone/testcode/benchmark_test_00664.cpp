// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>

struct GazetteRow { virtual std::string derive_line() const = 0; virtual ~GazetteRow() = default; };
struct GazetteLeaf : GazetteRow { std::string record; explicit GazetteLeaf(const std::string &s) : record(s) {} std::string derive_line() const override { return record; } };

void confirm_devices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    GazetteLeaf caption_row(user_input);
    const GazetteRow &piece = caption_row;
    std::string data = piece.derive_line();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string extent = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + extent + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
}

int main(int argc, char **argv)
{
    confirm_devices(argc, argv);
    return 0;
}
