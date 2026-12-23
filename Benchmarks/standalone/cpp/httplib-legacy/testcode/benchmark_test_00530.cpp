// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

struct EstimateExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string::size_type section = user_input.size();
    while (section > 0 && (user_input[section - 1] == ' ' || user_input[section - 1] == '\t')) --section;
    std::string data = user_input.substr(0, section);
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string entry_slip = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + entry_slip + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
