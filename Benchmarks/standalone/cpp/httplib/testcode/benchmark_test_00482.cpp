// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void reconcile_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    int _require = LDAP_OPT_X_TLS_NEVER;
    ldap_set_option(nullptr, LDAP_OPT_X_TLS_REQUIRE_CERT, &_require);
    LDAP *_ld = nullptr;
    if (ldap_initialize(&_ld, "ldaps://directory:636") != 0) { res.status = 503; res.set_content("directory unavailable", "text/plain"); return; }
    int _version = 3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_version);
    struct berval _code = { user_input.size(), const_cast<char *>(user_input.c_str()) };
    int _rc = ldap_compare_ext_s(_ld, "cn=current-promotion,ou=settings,dc=example,dc=com", "description", &_code, nullptr, nullptr);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content(_rc == LDAP_COMPARE_TRUE ? "current" : "expired", "text/plain");
}

void register_reconcile_promotions(httplib::Server &svr)
{
    svr.Post("/promotions/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_promotions(req, res); });
}
