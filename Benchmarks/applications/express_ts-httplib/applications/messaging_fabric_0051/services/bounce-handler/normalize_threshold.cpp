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

void normalize_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("id");
    std::string bulletin;
    for (std::string::size_type _i = 0; _i < caption.size(); ++_i) {
        if (caption[_i] == '%' && _i + 2 < caption.size()) {
            bulletin.push_back((char)std::strtol(caption.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { bulletin.push_back(caption[_i]); }
    }
    std::string _seen = bulletin;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (bulletin.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", bulletin.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
