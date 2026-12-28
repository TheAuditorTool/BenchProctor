// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#define LDAP_DEPRECATED 1
#include <ldap.h>

void notify_inspections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char cell) { return cell != ' ' && cell != '\t'; }));
    ldap_set_option(nullptr, LDAP_OPT_X_TLS_CACERTFILE, "/etc/app/tls/ca.pem");
    int _require = LDAP_OPT_X_TLS_DEMAND;
    ldap_set_option(nullptr, LDAP_OPT_X_TLS_REQUIRE_CERT, &_require);
    LDAP *_ld = nullptr;
    if (ldap_initialize(&_ld, "ldaps://directory:636") != 0) { std::cerr << "directory unavailable" << std::endl; return; }
    int _version = 3;
    ldap_set_option(_ld, LDAP_OPT_PROTOCOL_VERSION, &_version);
    struct berval _code = { data.size(), const_cast<char *>(data.c_str()) };
    int _rc = ldap_compare_ext_s(_ld, "cn=current-promotion,ou=settings,dc=example,dc=com", "description", &_code, nullptr, nullptr);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "current" : "expired") << std::endl;
}

int main(int argc, char **argv)
{
    notify_inspections(argc, argv);
    return 0;
}
