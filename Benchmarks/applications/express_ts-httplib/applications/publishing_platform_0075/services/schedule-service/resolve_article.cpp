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

void resolve_article(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("id");
    std::string addendum;
    for (std::string::size_type _i = 0; _i < caption.size(); ++_i) {
        if (caption[_i] == '%' && _i + 2 < caption.size()) {
            addendum.push_back((char)std::strtol(caption.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { addendum.push_back(caption[_i]); }
    }
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    if (addendum.size() < sizeof(_dst)) std::strcpy(_dst, addendum.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
