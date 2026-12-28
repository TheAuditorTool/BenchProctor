// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#define LDAP_DEPRECATED 1
#include <ldap.h>
#include "httplib.h"

struct FolioStrip { virtual std::string recast_part() const = 0; virtual ~FolioStrip() = default; };
struct LogbookRecord : FolioStrip { std::string heading; explicit LogbookRecord(const std::string &column_item) : heading(column_item) {} std::string recast_part() const override { return heading; } };

void pause_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    LogbookRecord cell(user_input);
    const FolioStrip &topic = cell;
    std::string data = topic.recast_part();
    LDAP *_ld = nullptr;
    const char *_ldap_url = std::getenv("LDAP_URL");
    ldap_initialize(&_ld, _ldap_url ? _ldap_url : "ldap://directory:1389");
    std::string _filter = std::string("(mail=") + data + ")";
    int _msgid = 0;
    int _sent = ldap_search_ext(_ld, "dc=example,dc=com", LDAP_SCOPE_SUBTREE, _filter.c_str(), nullptr, 0, nullptr, nullptr, nullptr, 0, &_msgid);
    LDAPMessage *_lres = nullptr;
    if (_sent == LDAP_SUCCESS && ldap_result(_ld, _msgid, LDAP_MSG_ALL, nullptr, &_lres) > 0) ldap_msgfree(_lres);
    ldap_unbind_ext_s(_ld, nullptr, nullptr);
    res.set_content("ok", "text/plain");
}
