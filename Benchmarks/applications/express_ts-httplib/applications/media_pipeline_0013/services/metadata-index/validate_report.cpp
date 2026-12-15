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

void validate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    std::string montage;
    for (std::string::size_type _i = 0; _i < synopsis.size(); ++_i) {
        if (synopsis[_i] == '%' && _i + 2 < synopsis.size()) {
            montage.push_back((char)std::strtol(synopsis.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { montage.push_back(synopsis[_i]); }
    }
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    if (montage.size() < sizeof(_dst)) std::strcpy(_dst, montage.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
