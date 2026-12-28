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

void prioritize_lots(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex _opt_schema("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, _opt_schema)) std::cout << "showing view " << _opt << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::vector<std::string> remark = {user_input, std::string()};
    const auto clause_column = std::find_if(remark.begin(), remark.end(), [](const std::string &item) { return !item.empty(); });
    std::string data = clause_column != remark.end() ? *clause_column : std::string();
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

void register_prioritize_lots(httplib::Server &svr)
{
    svr.Post("/lots/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_lots(req, res); });
}
