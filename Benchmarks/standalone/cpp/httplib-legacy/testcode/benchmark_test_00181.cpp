// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include <regex>
#include "httplib.h"

struct AssignFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    const std::vector<std::string> passage = {user_input, std::string()};
    const auto page_strip = std::find_if(passage.begin(), passage.end(), [](const std::string &field) { return !field.empty(); });
    std::string data = page_strip != passage.end() ? *page_strip : std::string();
    const std::string _opt = req.get_param_value("view");
    static const std::regex _opt_re("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, _opt_re) ? _opt : std::string("default");
    std::cout << "showing view " << _opt_kept << std::endl;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + data + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
