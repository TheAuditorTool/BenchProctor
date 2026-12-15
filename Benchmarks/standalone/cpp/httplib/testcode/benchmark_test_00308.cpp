// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void hold_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    const char *_bind_dn = std::getenv("LDAP_BIND_DN");
    std::string _bind_pw;
    if (std::FILE *_pwf = std::fopen("/run/secrets/ldap_bind_password", "r")) {
        char _pwchunk[256];
        _bind_pw.assign(_pwchunk, std::fread(_pwchunk, 1, sizeof(_pwchunk), _pwf));
        std::fclose(_pwf);
    }
    if (!_bind_dn || _bind_pw.empty() || ldap_simple_bind_s(_ld, _bind_dn, _bind_pw.c_str()) != LDAP_SUCCESS) { ldap_unbind_ext_s(_ld, nullptr, nullptr); res.status = 503; res.set_content("directory service account unavailable", "text/plain"); return; }
    std::string _dn = std::string("uid=") + data + ",ou=people,dc=example,dc=com";
    char *_status[] = { const_cast<char *>("suspended"), nullptr };
    LDAPMod _mod{};
    _mod.mod_op = LDAP_MOD_REPLACE;
    _mod.mod_type = const_cast<char *>("employeeType");
    _mod.mod_vals.modv_strvals = _status;
    LDAPMod *_mods[] = { &_mod, nullptr };
    ldap_modify_ext_s(_ld, _dn.c_str(), _mods, nullptr, nullptr);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
