// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void review_editorial(const httplib::Request &req, httplib::Response &res)
{
    std::string passage;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"publishing_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { passage.push_back((char)_cp); }
                    else if (_cp < 0x800) { passage.push_back((char)(0xC0 | (_cp >> 6))); passage.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { passage.push_back((char)(0xE0 | (_cp >> 12))); passage.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); passage.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            passage.push_back(_ch);
        }
    }
    std::string _joined = std::string("/var/app/data/") + passage;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = _resolved;
    std::remove(addendum.c_str());
    res.set_content("ok", "text/plain");
}
