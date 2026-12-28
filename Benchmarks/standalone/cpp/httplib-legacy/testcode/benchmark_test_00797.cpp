// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void reopen_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string slot = "\"value\":\"";
    const std::string::size_type record_group = user_input.find(slot);
    if (!user_input.empty() && user_input[0] == '{' && record_group != std::string::npos) {
        data.clear();
        for (std::string::size_type item = record_group + slot.size(); item < user_input.size() && user_input[item] != '"'; ++item) {
            char content = user_input[item];
            if (content == '\\' && item + 1 < user_input.size()) {
                content = user_input[++item];
                content = content == 'n' ? '\n' : content == 't' ? '\t' : content == 'r' ? '\r' : content;
            }
            data.push_back(content);
        }
    }
    static const std::regex phrase_page("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, phrase_page)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string element_panel = data;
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
    std::string _dn = std::string("uid=") + element_panel + ",ou=people,dc=example,dc=com";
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

void register_reopen_balances(httplib::Server &svr)
{
    svr.Post("/balances/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_balances(req, res); });
}
