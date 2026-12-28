// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void track_customers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex topic("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, topic)) std::cout << "showing client " << _opt << std::endl;
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex notice_piece("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, notice_piece)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string heading = data;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _dn = std::string("uid=") + heading + ",ou=people,dc=example,dc=com";
    struct berval _role = { 5, const_cast<char *>("admin") };
    int _rc = ldap_compare_ext_s(_ld, _dn.c_str(), "employeeType", &_role, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "admin" : "user") << std::endl;
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}

void register_track_customers(httplib::Server &svr)
{
    svr.Post("/customers/track", [](const httplib::Request &req, httplib::Response &res) { track_customers(req, res); });
}
