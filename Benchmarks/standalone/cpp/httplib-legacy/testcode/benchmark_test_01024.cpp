// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <functional>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

struct RescheduleGuestsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleGuestsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    auto entry = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = entry(user_input);
    std::string text_sheet = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|user|guest|service)$")) ? data : std::string("admin");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + text_sheet + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
