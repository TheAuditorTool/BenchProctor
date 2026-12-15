// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("id");
    std::string grievance;
    grievance.reserve(heading.size());
    for (char _c : heading) { if (_c == '\0') break; grievance.push_back(_c); }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    size_t _n = grievance.size();
    std::memcpy(_dst, grievance.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
