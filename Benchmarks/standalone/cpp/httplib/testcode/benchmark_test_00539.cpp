// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void create_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int subject = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(subject > 0 ? static_cast<std::string::size_type>(subject) : 0, '\0');
    if (subject > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    ldap_set_option(nullptr, LDAP_OPT_X_TLS_CACERTFILE, "/etc/app/certs/directory-ca.pem");
    int _require = LDAP_OPT_X_TLS_DEMAND;
    ldap_set_option(nullptr, LDAP_OPT_X_TLS_REQUIRE_CERT, &_require);
    LDAP *_ld = nullptr;
    if (ldap_initialize(&_ld, "ldaps://directory:636") != 0) { res.status = 503; res.set_content("directory unavailable", "text/plain"); return; }
    int _version = 3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_version);
    struct berval _code = { data.size(), const_cast<char *>(data.c_str()) };
    int _rc = ldap_compare_ext_s(_ld, "cn=current-promotion,ou=settings,dc=example,dc=com", "description", &_code, nullptr, nullptr);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content(_rc == LDAP_COMPARE_TRUE ? "current" : "expired", "text/plain");
}

void register_create_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/create", [](const httplib::Request &req, httplib::Response &res) { create_deposits(req, res); });
}
