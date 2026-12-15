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
#include "httplib.h"

void record_decision(const httplib::Request &req, httplib::Response &res)
{
    std::string notice;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"risk_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { notice.push_back((char)_cp); }
                    else if (_cp < 0x800) { notice.push_back((char)(0xC0 | (_cp >> 6))); notice.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { notice.push_back((char)(0xE0 | (_cp >> 12))); notice.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); notice.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            notice.push_back(_ch);
        }
    }
    std::string _seen = notice;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(notice.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    const bool _line = _part.find('\n') != std::string::npos;
    std::cout << (_line ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
