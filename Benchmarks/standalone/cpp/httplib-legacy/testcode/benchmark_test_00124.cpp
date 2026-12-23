// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <stdexcept>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void hold_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$");
    std::string draft = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + draft + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}

void register_hold_products(httplib::Server &svr)
{
    svr.Post("/products/hold", [](const httplib::Request &req, httplib::Response &res) { hold_products(req, res); });
}
