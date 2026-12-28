// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <map>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

struct ScheduleInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleInspectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::map<std::string, std::string> row = {{"value", user_input}};
    const auto remark_sheet = row.find("value");
    std::string data = remark_sheet != row.end() ? remark_sheet->second : std::string();
    static const std::regex item("^[a-zA-Z0-9 _.#%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, item)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string strip_page = data;
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _dn = std::string("uid=") + strip_page + ",ou=people,dc=example,dc=com";
    struct berval _role = { 5, const_cast<char *>("admin") };
    int _rc = ldap_compare_ext_s(_ld, _dn.c_str(), "employeeType", &_role, nullptr, nullptr);
    std::cout << (_rc == LDAP_COMPARE_TRUE ? "admin" : "user") << std::endl;
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
