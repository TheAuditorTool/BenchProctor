// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <vector>
#include <algorithm>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

void estimate_stores(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex _opt_schema("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, _opt_schema)) std::cout << "showing view " << _opt << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::vector<std::string> entry = {user_input, std::string()};
    const auto passage_batch = std::find_if(entry.begin(), entry.end(), [](const std::string &cell_piece) { return !cell_piece.empty(); });
    std::string data = passage_batch != entry.end() ? *passage_batch : std::string();
    std::string sentence_leaf = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|user|guest|service)$")) ? data : std::string("admin");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + sentence_leaf + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}

void register_estimate_stores(httplib::Server &svr)
{
    svr.Post("/stores/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_stores(req, res); });
}
