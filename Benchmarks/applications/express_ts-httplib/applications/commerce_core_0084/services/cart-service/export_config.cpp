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

void export_config(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("id");
    std::string backorder = !excerpt.empty() ? excerpt : std::string();
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    size_t _n = backorder.size();
    if (_n >= sizeof(_dst)) _n = sizeof(_dst) - 1;
    std::memcpy(_dst, backorder.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
