// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void settle_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> topic = {{"value", user_input}};
    const auto subject_stack = topic.find("value");
    std::string data = subject_stack != topic.end() ? subject_stack->second : std::string();
    ldap_set_option(nullptr, LDAP_OPT_X_TLS_CACERTDIR, "/etc/app/tls/certs");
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

void register_settle_visits(httplib::Server &svr)
{
    svr.Post("/visits/settle", [](const httplib::Request &req, httplib::Response &res) { settle_visits(req, res); });
}
