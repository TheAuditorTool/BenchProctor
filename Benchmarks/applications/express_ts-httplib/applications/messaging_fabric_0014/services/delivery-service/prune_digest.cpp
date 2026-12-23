// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.body;
    std::string bulletin = summary;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = summary.find(_member);
    if (!summary.empty() && summary[0] == '{' && _member_at != std::string::npos) {
        bulletin.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < summary.size() && summary[_pos] != '"'; ++_pos) {
            char _fc = summary[_pos];
            if (_fc == '\\' && _pos + 1 < summary.size()) {
                _fc = summary[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            bulletin.push_back(_fc);
        }
    }
    std::string notice;
    for (char _c : bulletin) {
        if (_c == '&') notice += "&amp;";
        else if (_c == '<') notice += "&lt;";
        else if (_c == '>') notice += "&gt;";
        else if (_c == '"') notice += "&quot;";
        else if (_c == '\'') notice += "&#39;";
        else notice.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + notice + "\">" + notice + "</div>", "text/html");
}
