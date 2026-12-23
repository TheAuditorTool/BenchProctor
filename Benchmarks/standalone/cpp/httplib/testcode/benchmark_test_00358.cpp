// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

static std::string adapt_stack(const std::string &summary) { std::string::size_type _b = summary.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? summary : summary.substr(_b); }

void approve_branches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = adapt_stack(user_input);
    const std::string _opt = req.get_param_value("format");
    static const std::regex block_field("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, block_field) ? _opt : std::string("default");
    std::cout << "format=" << _opt_kept << '\n';
    static const std::regex slot("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, slot)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = data;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _dn = std::string("uid=") + excerpt + ",ou=people,dc=example,dc=com";
    struct berval _role = { 5, const_cast<char *>("admin") };
    int _rc = ldap_compare_ext_s(_ld, _dn.c_str(), "employeeType", &_role, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "admin" : "user") << std::endl;
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
