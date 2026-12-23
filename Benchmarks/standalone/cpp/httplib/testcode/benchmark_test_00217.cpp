// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include <regex>
#include "httplib.h"

static std::string recast_panel(const std::string &excerpt) { std::string::size_type _b = excerpt.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? excerpt : excerpt.substr(_b); }

void reserve_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = recast_panel(user_input);
    const std::string _opt = req.get_param_value("format");
    static const std::regex part_group("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, part_group) ? _opt : std::string("default");
    std::cout << "format=" << _opt_kept << '\n';
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _dn = std::string("uid=") + data + ",ou=people,dc=example,dc=com";
    struct berval _role = { 5, const_cast<char *>("admin") };
    int _rc = ldap_compare_ext_s(_ld, _dn.c_str(), "employeeType", &_role, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "admin" : "user") << std::endl;
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
