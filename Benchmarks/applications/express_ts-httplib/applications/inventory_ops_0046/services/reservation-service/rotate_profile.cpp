// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("id");
    std::string restock;
    switch (snippet.empty() ? '\0' : snippet[0]) {
        case '\0':
            restock.clear();
            break;
        default:
            restock = snippet;
            break;
    }
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    size_t _n = restock.size();
    if (_n > 15) _n = 15;
    std::memcpy(_dst, restock.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
