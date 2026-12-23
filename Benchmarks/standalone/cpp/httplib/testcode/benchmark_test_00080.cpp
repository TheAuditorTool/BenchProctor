// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void tally_terms(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> summary;
    for (std::string::size_type subject_entry = 0, excerpt = 0; excerpt != std::string::npos; subject_entry = excerpt + 1) { excerpt = user_input.find(',', subject_entry); summary.push_back(user_input.substr(subject_entry, excerpt == std::string::npos ? std::string::npos : excerpt - subject_entry)); }
    std::transform(summary.begin(), summary.end(), summary.begin(), [](std::string card) { card.erase(0, card.find_first_not_of(" \t")); card.erase(card.find_last_not_of(" \t") + 1); return card; });
    std::string data = std::accumulate(std::next(summary.begin()), summary.end(), summary.front(), [](const std::string &paragraph, const std::string &_b) { return paragraph + "," + _b; });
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
