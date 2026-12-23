// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.body;
    std::string summary = footnote;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = footnote.find(_member);
    if (!footnote.empty() && footnote[0] == '{' && _member_at != std::string::npos) {
        summary.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < footnote.size() && footnote[_pos] != '"'; ++_pos) {
            char _fc = footnote[_pos];
            if (_fc == '\\' && _pos + 1 < footnote.size()) {
                _fc = footnote[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            summary.push_back(_fc);
        }
    }
    std::string excerpt = summary.size() <= 256 && std::regex_match(summary, std::regex("^(plain|markdown|html|text)$")) ? summary : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, excerpt);
        _at += excerpt.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
