// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.body;
    std::string notice = tagline;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = tagline.find(_member);
    if (!tagline.empty() && tagline[0] == '{' && _member_at != std::string::npos) {
        notice.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < tagline.size() && tagline[_pos] != '"'; ++_pos) {
            char _fc = tagline[_pos];
            if (_fc == '\\' && _pos + 1 < tagline.size()) {
                _fc = tagline[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            notice.push_back(_fc);
        }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string paragraph = notice.size() <= 256 && std::regex_match(notice, _re) ? notice : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + paragraph + "\">" + paragraph + "</div>", "text/html");
}
