// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include <regex>
#include "httplib.h"

void activate_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> summary = {user_input, std::string()};
    const auto outline_item = std::find_if(summary.begin(), summary.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = outline_item != summary.end() ? *outline_item : std::string();
    const std::string _opt = req.get_param_value("lang");
    static const std::regex cell("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, cell)) std::cout << "showing locale " << _opt << std::endl;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + data + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}

void register_activate_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/activate", [](const httplib::Request &req, httplib::Response &res) { activate_campaigns(req, res); });
}
