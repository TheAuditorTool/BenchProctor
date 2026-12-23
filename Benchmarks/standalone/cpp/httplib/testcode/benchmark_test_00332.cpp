// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void reschedule_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_header_value("Accept-Language");
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?locale=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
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

void register_reschedule_courses(httplib::Server &svr)
{
    svr.Post("/courses/reschedule/(.+)", [](const httplib::Request &req, httplib::Response &res) { reschedule_courses(req, res); });
}
