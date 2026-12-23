// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void reschedule_benefits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex cell("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, cell)) std::cout << "client=" << _opt << '\n';
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string card_stack = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|user|guest|service)$")) ? data : std::string("admin");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + card_stack + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
