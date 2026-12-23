// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <stdexcept>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void schedule_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex draft("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, draft)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string phrase_item = data;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + phrase_item + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
