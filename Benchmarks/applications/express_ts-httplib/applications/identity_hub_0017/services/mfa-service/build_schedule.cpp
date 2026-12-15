// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("field");
    std::string persona;
    for (std::string::size_type _i = 0; _i < notice.size(); ++_i) {
        if (notice[_i] == '%' && _i + 2 < notice.size()) {
            persona.push_back((char)std::strtol(notice.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(notice[_i]); }
    }
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::size_t _cap = std::strtoul(persona.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *_grown = static_cast<char *>(std::realloc(_buf, _cap));
    do {
        if (_grown == nullptr) break;
        _buf = _grown;
        std::cout << _buf << " " << _cap << std::endl;
    } while (0);
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
