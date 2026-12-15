// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct TransferSurveysHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferSurveysHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = user_input.find(_member);
    if (!user_input.empty() && user_input[0] == '{' && _member_at != std::string::npos) {
        data.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < user_input.size() && user_input[_pos] != '"'; ++_pos) {
            char _fc = user_input[_pos];
            if (_fc == '\\' && _pos + 1 < user_input.size()) {
                _fc = user_input[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            data.push_back(_fc);
        }
    }
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
