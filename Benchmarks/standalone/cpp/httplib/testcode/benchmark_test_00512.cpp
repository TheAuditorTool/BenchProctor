// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <vector>
#include <algorithm>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void lock_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::vector<std::string> note = {user_input, std::string()};
    const auto extent_unit = std::find_if(note.begin(), note.end(), [](const std::string &subject) { return !subject.empty(); });
    std::string data = extent_unit != note.end() ? *extent_unit : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$");
    std::string topic = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + topic + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
