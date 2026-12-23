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

struct ScheduleAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> slot = {user_input, std::string()};
    const auto detail_item = std::find_if(slot.begin(), slot.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = detail_item != slot.end() ? *detail_item : std::string();
    const std::string _opt = req.get_param_value("lang");
    static const std::regex card("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, card)) std::cout << "showing locale " << _opt << std::endl;
    static const std::regex summary("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, summary)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = data;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(uid=") + excerpt + ")";
    LDAPMessage *_lres = nullptr;
    ldap_search_ext_s(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_lres);
    if (_lres) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
