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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void load_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("id");
    std::string cohort = cpp_own(heading);
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    std::memset(&_x, 0, sizeof(_x));
    if (!cohort.empty()) _x = (int)cohort[0];
    std::cout << (_x + (int)cohort.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
