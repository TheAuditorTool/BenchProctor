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

void create_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> row = {user_input, std::string()};
    const auto paragraph_lot = std::find_if(row.begin(), row.end(), [](const std::string &entry) { return !entry.empty(); });
    std::string data = paragraph_lot != row.end() ? *paragraph_lot : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string summary_item = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _dn = std::string("uid=") + summary_item + ",ou=people,dc=example,dc=com";
    struct berval _role = { 5, const_cast<char *>("admin") };
    int _rc = ldap_compare_ext_s(_ld, _dn.c_str(), "employeeType", &_role, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "admin" : "user") << std::endl;
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}

void register_create_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/create", [](const httplib::Request &req, httplib::Response &res) { create_coupons(req, res); });
}
