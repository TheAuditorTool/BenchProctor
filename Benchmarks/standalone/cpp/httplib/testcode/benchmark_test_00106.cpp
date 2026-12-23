// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void merge_branches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string::size_type excerpt = user_input.size();
    while (excerpt > 0 && (user_input[excerpt - 1] == ' ' || user_input[excerpt - 1] == '\t')) --excerpt;
    std::string data = user_input.substr(0, excerpt);
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string draft_record = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + draft_record + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}

void register_merge_branches(httplib::Server &svr)
{
    svr.Post("/branches/merge", [](const httplib::Request &req, httplib::Response &res) { merge_branches(req, res); });
}
