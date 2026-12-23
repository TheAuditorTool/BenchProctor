// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void route_alert(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"telemetry_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { excerpt.push_back((char)_cp); }
                    else if (_cp < 0x800) { excerpt.push_back((char)(0xC0 | (_cp >> 6))); excerpt.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { excerpt.push_back((char)(0xE0 | (_cp >> 12))); excerpt.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); excerpt.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            excerpt.push_back(_ch);
        }
    }
    std::string _seen = excerpt;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[excerpt.size() + 1];
    std::strcpy(_p, excerpt.c_str());
    std::cout << _p << std::endl;
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << std::strlen(_p) << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
