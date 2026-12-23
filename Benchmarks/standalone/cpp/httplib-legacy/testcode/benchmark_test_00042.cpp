// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

struct ShowUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowUnitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(admin|user|guest|service)$")) ? _opt : std::string("admin");
    std::cout << "sort order: " << _opt_kept << std::endl;
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string draft = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _dn = std::string("uid=") + draft + ",ou=people,dc=example,dc=com";
    struct berval _role = { 5, const_cast<char *>("admin") };
    int _rc = ldap_compare_ext_s(_ld, _dn.c_str(), "employeeType", &_role, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "admin" : "user") << std::endl;
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
