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

void settle_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::vector<std::string> paragraph = {user_input, std::string()};
    const auto element_part = std::find_if(paragraph.begin(), paragraph.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = element_part != paragraph.end() ? *element_part : std::string();
    std::string card = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|user|guest|service)$")) ? data : std::string("admin");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _dn = std::string("uid=") + card + ",ou=people,dc=example,dc=com";
    struct berval _role = { 5, const_cast<char *>("admin") };
    int _rc = ldap_compare_ext_s(_ld, _dn.c_str(), "employeeType", &_role, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "admin" : "user") << std::endl;
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
