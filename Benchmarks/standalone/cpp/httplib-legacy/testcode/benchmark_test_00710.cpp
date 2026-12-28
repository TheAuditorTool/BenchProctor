// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

struct RankItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex _opt_schema("^[a-zA-Z0-9 _.#%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, _opt_schema)) std::cout << "showing view " << _opt << std::endl;
    std::string user_input = req.get_header_value("Referer");
    const std::string::size_type remark = 1048576;
    auto text_sheet = [remark](const std::string &content) { return content.size() > remark ? content.substr(0, remark) : content; };
    std::string data = text_sheet(user_input);
    std::string item = data.size() <= 256 && std::regex_match(data, std::regex("^(admin|user|guest|service)$")) ? data : std::string("admin");
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + item + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
